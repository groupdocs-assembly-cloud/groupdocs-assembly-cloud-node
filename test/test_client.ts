/*
* The MIT License (MIT)
*
* Copyright (c) Aspose Pty Ltd
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
*
* The above copyright notice and this permission notice shall be included in all
* copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*/

import { expect } from "chai";
import * as http from "http";
import { AddressInfo } from "net";
import jwt = require("jsonwebtoken");
import "mocha";
import { AssembleApi, FileApi, FolderApi, InfoApi, StorageApi } from "../src/assembly_api";
import { Configuration } from "../src/configuration";
import { PackageVersion } from "../src/package_version";
import {
    AssembleDocumentDirectRequest, AssembleDocumentRequest, AssembleOptions, DeleteFolderRequest, DownloadFileRequest,
    FilesList, FormatsResult, GetFilesListRequest, GetSupportedFileFormatsRequest, MoveFileRequest, ObjectExistsRequest,
    TemplateFileInfo, UploadFileRequest,
} from "../src/model";

interface RecordedRequest {
    method: string;
    url: string;
    headers: http.IncomingHttpHeaders;
    body: Buffer;
}

/**
 * Unit tests of the client: they run against a local server and do not need the cloud
 */
describe("client", function() {
    this.timeout(30000);

    let server: http.Server;
    let config: Configuration;
    let requests: RecordedRequest[];
    let respond: (request: RecordedRequest, response: http.ServerResponse) => void;

    function json(response: http.ServerResponse, status: number, body: any) {
        response.writeHead(status, { "content-type": "application/json" });
        response.end(JSON.stringify(body));
    }

    // requests of the API, the token requests are not included
    function apiRequests() {
        return requests.filter((request) => request.url.indexOf("/connect/token") < 0);
    }

    before((done) => {
        server = http.createServer((request, response) => {
            const chunks: Buffer[] = [];
            request.on("data", (chunk) => chunks.push(chunk));
            request.on("end", () => {
                const recorded = { method: request.method, url: request.url, headers: request.headers, body: Buffer.concat(chunks) };
                requests.push(recorded);
                if (request.url === "/connect/token") {
                    json(response, 200, { access_token: jwt.sign({ exp: Math.floor(Date.now() / 1000) + 3600 }, "secret") });
                } else {
                    respond(recorded, response);
                }
            });
        });
        server.listen(0, "127.0.0.1", done);
    });

    after((done) => {
        server.close(done);
    });

    beforeEach(() => {
        requests = [];
        respond = (_request, response) => json(response, 200, {});
        config = new Configuration("app-sid", "app-key");
        config.apiBaseUrl = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
    });

    it("uses the production API by default", () => {
        const defaults = new Configuration("app-sid", "app-key");

        expect(defaults.getServerUrl()).equal("https://api.groupdocs.cloud/v1.0");
        expect(PackageVersion).equal("26.12.0");
    });

    it("sends authorization and SDK headers, requests the token once", async () => {
        const api = InfoApi.fromConfig(config);
        await api.getSupportedFileFormats(new GetSupportedFileFormatsRequest());
        await api.getSupportedFileFormats(new GetSupportedFileFormatsRequest());

        expect(requests.filter((request) => request.url === "/connect/token").length).equal(1);
        const call = apiRequests()[0];
        expect(call.url).equal("/v1.0/assembly/formats");
        expect(call.headers.authorization).match(/^Bearer ey/);
        expect(call.headers["x-groupdocs-client"]).equal("node.js sdk");
        expect(call.headers["x-groupdocs-client-version"]).equal(PackageVersion);
        const token = requests[0];
        expect(token.body.toString()).equal("grant_type=client_credentials&client_id=app-sid&client_secret=app-key");
    });

    it("assembleDocumentDirect sends the template, its file name, the data and the culture", async () => {
        respond = (_request, response) => {
            response.writeHead(200, { "content-type": "application/pdf" });
            response.end(Buffer.from("%PDF-1.7"));
        };
        const template = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0xff, 0x00]);
        const request = new AssembleDocumentDirectRequest("pdf", template, "template \u0141.docx", '{"a":1}', "en-US");
        const result = await AssembleApi.fromConfig(config).assembleDocumentDirect(request);

        expect(result.toString()).equal("%PDF-1.7");
        const call = apiRequests()[0];
        expect(call.method).equal("PUT");
        expect(call.url).equal("/v1.0/assembly/assemble?saveFormat=pdf&culture=en-US");
        expect(call.headers["content-type"]).match(/^multipart\/form-data; boundary=/);
        const body = call.body.toString("latin1");
        expect(body).contain('name="template"; filename="template \u00c5\u0081.docx"');
        expect(body).contain('name="reportData"');
        expect(body).contain('{"a":1}');
        expect(call.body.indexOf(template)).greaterThan(0);
    });

    it("assembleDocumentDirect does not send the culture when it is not set", async () => {
        const request = new AssembleDocumentDirectRequest("docx", Buffer.from("x"), "template.txt", "{}");
        await AssembleApi.fromConfig(config).assembleDocumentDirect(request);

        expect(apiRequests()[0].url).equal("/v1.0/assembly/assemble?saveFormat=docx");
    });

    it("assembleDocument sends the options and skips the ones that are not set", async () => {
        const options = new AssembleOptions({
            templateFileInfo: new TemplateFileInfo({ filePath: "folder/template.docx" }),
            saveFormat: "pdf",
            reportData: '{"a":1}',
            culture: "de-DE",
        });
        await AssembleApi.fromConfig(config).assembleDocument(new AssembleDocumentRequest(options));

        const call = apiRequests()[0];
        expect(call.method).equal("POST");
        expect(call.url).equal("/v1.0/assembly/assemble");
        expect(JSON.parse(call.body.toString())).deep.equal({
            templateFileInfo: { filePath: "folder/template.docx" },
            saveFormat: "pdf",
            reportData: '{"a":1}',
            culture: "de-DE",
        });
    });

    it("escapes path parameters", async () => {
        const name = "Folder 1/file #1? & 100% \u0141.docx";
        const storage = StorageApi.fromConfig(config);
        const files = FileApi.fromConfig(config);
        await storage.objectExists(new ObjectExistsRequest(name));
        await files.downloadFile(new DownloadFileRequest(name));
        await files.moveFile(new MoveFileRequest(name, "dest folder/new #2.docx"));
        await FolderApi.fromConfig(config).deleteFolder(new DeleteFolderRequest("a b/c#d", undefined, true));

        const escaped = "Folder%201/file%20%231%3F%20%26%20100%25%20%C5%81.docx";
        expect(apiRequests().map((request) => request.url)).deep.equal([
            "/v1.0/assembly/storage/exist/" + escaped,
            "/v1.0/assembly/storage/file/" + escaped,
            "/v1.0/assembly/storage/file/move/" + escaped + "?destPath=dest+folder%2Fnew+%232.docx",
            "/v1.0/assembly/storage/folder/a%20b/c%23d?recursive=true",
        ]);
    });

    it("uploads the file as multipart form data", async () => {
        const content = Buffer.from([0, 1, 2, 3, 255, 254]);
        await FileApi.fromConfig(config).uploadFile(new UploadFileRequest("folder/file.bin", content));

        const call = apiRequests()[0];
        expect(call.method).equal("PUT");
        expect(call.url).equal("/v1.0/assembly/storage/file/folder/file.bin");
        expect(call.headers["content-type"]).match(/^multipart\/form-data; boundary=/);
        expect(call.body.indexOf(content)).greaterThan(0);
    });

    it("returns typed models", async () => {
        respond = (request, response) => {
            if (request.url.indexOf("/formats") > 0) {
                json(response, 200, { formats: [{ extension: ".docx", fileFormat: "Microsoft Word" }] });
            } else {
                json(response, 200, { value: [{ name: "a.docx", isFolder: false, size: 5, modifiedDate: "2026-01-02T03:04:05Z", path: "a.docx" }] });
            }
        };
        const formats = await InfoApi.fromConfig(config).getSupportedFileFormats(new GetSupportedFileFormatsRequest());
        const list = await FolderApi.fromConfig(config).getFilesList(new GetFilesListRequest("/"));

        expect(formats).instanceOf(FormatsResult);
        expect(formats.formats[0].extension).equal(".docx");
        expect(list).instanceOf(FilesList);
        expect(list.value[0].modifiedDate).instanceOf(Date);
        expect(list.value[0].modifiedDate.toISOString()).equal("2026-01-02T03:04:05.000Z");
    });

    it("rejects with the message and the status of the service error", async () => {
        respond = (_request, response) => json(response, 400, { requestId: "1", error: { code: "ErrorInvalidInputData", message: "ReportData is empty." } });
        const request = new AssembleDocumentRequest(new AssembleOptions({ saveFormat: "pdf" }));
        let error: any;
        try {
            await AssembleApi.fromConfig(config).assembleDocument(request);
        } catch (e) {
            error = e;
        }

        expect(error).deep.equal({ message: "ReportData is empty.", code: "ErrorInvalidInputData", status: 400 });
    });

    it("rejects with the text when the body of the error is not JSON", async () => {
        respond = (_request, response) => {
            response.writeHead(502, { "content-type": "text/plain" });
            response.end("Bad gateway");
        };
        let error: any;
        try {
            await InfoApi.fromConfig(config).getSupportedFileFormats(new GetSupportedFileFormatsRequest());
        } catch (e) {
            error = e;
        }

        expect(error).deep.equal({ message: "Bad gateway", code: 502, status: 502 });
    });

    it("rejects with the connection error when the service is not reachable", async () => {
        const unreachable = new Configuration("app-sid", "app-key");
        unreachable.apiBaseUrl = "http://127.0.0.1:1";
        let error: any;
        try {
            await InfoApi.fromConfig(unreachable).getSupportedFileFormats(new GetSupportedFileFormatsRequest());
        } catch (e) {
            error = e;
        }

        expect(error.code).equal("ECONNREFUSED");
        expect(error.message).not.contain("Error while parse server error");
    });

    it("requires parameters", async () => {
        const api = AssembleApi.fromConfig(config);
        let message = "";
        try {
            await api.assembleDocument(new AssembleDocumentRequest(undefined));
        } catch (e) {
            message = e.message;
        }

        expect(message).equal('Required parameter "requestObj.assembleOptions" was null or undefined when calling assembleDocument.');
        expect(requests.length).equal(0);
    });
});
