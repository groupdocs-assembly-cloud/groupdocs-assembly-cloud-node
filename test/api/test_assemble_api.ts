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
import "mocha";
import {
    AssembleDocumentDirectRequest, AssembleDocumentRequest, AssembleOptions, TemplateFileInfo, UploadFileRequest,
} from "../../src/model";
import * as TestContext from "../test_context";
import { TestFile } from "../test_file";

const moneyTemplate = '<<[client]>> total: <<[total]:"C">>';
const moneyData = JSON.stringify({ client: "J\u00fcrgen \u0141ukasz", total: 1234.5 });
const cultures = {
    "en-US": "J\u00fcrgen \u0141ukasz total: $1,234.50",
    "en-GB": "J\u00fcrgen \u0141ukasz total: \u00a31,234.50",
};

function tableOptions(saveFormat: string): AssembleOptions {
    return new AssembleOptions({
        templateFileInfo: new TemplateFileInfo({ filePath: TestFile.TableTemplate.GetPath() }),
        saveFormat,
        reportData: TestContext.getTestFileBuffer(TestFile.TableData).toString("utf8"),
    });
}

describe("assemble_api", function() {
    this.timeout(120000);

    before(async () => {
        await TestContext.uploadTestFiles();
    });

    afterEach(async () => {
        await TestContext.cleanupTempFolders();
    });

    it("TestAssembleDocument", async () => {
        const result = await TestContext.getAssembleApi().assembleDocument(new AssembleDocumentRequest(tableOptions("pdf")));

        expect(result.length).greaterThan(0);
        expect(result.slice(0, 4).toString()).equal("%PDF");
    });

    it("TestAssembleDocumentWithPlainObjectOptions", async () => {
        // JavaScript callers pass object literals
        const options = {
            templateFileInfo: { filePath: TestFile.TableTemplate.GetPath() },
            saveFormat: "pdf",
            reportData: TestContext.getTestFileBuffer(TestFile.TableData).toString("utf8"),
        };
        const result = await TestContext.getAssembleApi().assembleDocument(new AssembleDocumentRequest(options as any));

        expect(result.slice(0, 4).toString()).equal("%PDF");
    });

    it("TestAssembleDocumentToStorage", async () => {
        const options = tableOptions("pdf");
        options.outputPath = TestContext.newTempFolder() + "/report.pdf";
        const result = await TestContext.getAssembleApi().assembleDocument(new AssembleDocumentRequest(options));

        // the document is saved to the storage, the result describes the saved file
        expect(JSON.parse(result.toString("utf8")).path).equal(options.outputPath);
        expect(await TestContext.exists(options.outputPath)).equal(true);
    });

    it("TestAssembleDocumentWithCulture", async () => {
        const path = TestContext.newTempFolder() + "/money.txt";
        await TestContext.getFileApi().uploadFile(new UploadFileRequest(path, Buffer.from(moneyTemplate)));

        for (const culture of Object.keys(cultures)) {
            const options = new AssembleOptions({
                templateFileInfo: new TemplateFileInfo({ filePath: path }),
                saveFormat: "txt",
                reportData: moneyData,
                culture,
            });
            const result = await TestContext.getAssembleApi().assembleDocument(new AssembleDocumentRequest(options));

            expect(result.toString("utf8")).contain(cultures[culture], culture);
        }
    });

    it("TestAssembleDocumentWithoutReportData", async () => {
        const options = tableOptions("pdf");
        options.reportData = "";
        const error = await TestContext.catchError(TestContext.getAssembleApi().assembleDocument(new AssembleDocumentRequest(options)));

        expect(error.status).equal(400);
        expect(error.message).contain("ReportData");
    });

    it("TestAssembleDocumentDirect", async () => {
        const request = new AssembleDocumentDirectRequest("pdf", TestContext.getTestFileBuffer(TestFile.TableTemplate),
            TestFile.TableTemplate.fileName, TestContext.getTestFileBuffer(TestFile.TableData).toString("utf8"));
        const result = await TestContext.getAssembleApi().assembleDocumentDirect(request);

        expect(result.length).greaterThan(0);
        expect(result.slice(0, 4).toString()).equal("%PDF");
    });

    it("TestAssembleDocumentDirectWithCulture", async () => {
        for (const culture of Object.keys(cultures)) {
            const request = new AssembleDocumentDirectRequest("txt", Buffer.from(moneyTemplate), "money.txt", moneyData, culture);
            const result = await TestContext.getAssembleApi().assembleDocumentDirect(request);

            expect(result.toString("utf8")).contain(cultures[culture], culture);
        }
    });

    it("TestAssembleDocumentDirectUnsupportedFormat", async () => {
        const request = new AssembleDocumentDirectRequest("zzz", Buffer.from(moneyTemplate), "money.txt", moneyData);
        const error = await TestContext.catchError(TestContext.getAssembleApi().assembleDocumentDirect(request));

        expect(error.status).equal(400);
        expect(error.message).equal("Format 'zzz' is not supported.");
    });

    it("TestAssembleDocumentDirectRequiresParameters", async () => {
        const api = TestContext.getAssembleApi();
        const template = Buffer.from(moneyTemplate);

        for (const request of [
            new AssembleDocumentDirectRequest(undefined, template, "money.txt", moneyData),
            new AssembleDocumentDirectRequest("txt", undefined, "money.txt", moneyData),
            new AssembleDocumentDirectRequest("txt", template, undefined, moneyData),
            new AssembleDocumentDirectRequest("txt", template, "money.txt", undefined),
        ]) {
            const error = await TestContext.catchError(api.assembleDocumentDirect(request));
            expect(error.message).contain("was null or undefined");
        }
    });
});
