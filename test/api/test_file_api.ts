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
    CopyFileRequest, DeleteFileRequest, DownloadFileRequest, FilesUploadResult, MoveFileRequest, UploadFileRequest,
} from "../../src/model";
import * as TestContext from "../test_context";
import { TestFile } from "../test_file";

describe("file_api", function() {
    this.timeout(120000);

    before(async () => {
        await TestContext.uploadTestFiles();
    });

    afterEach(async () => {
        await TestContext.cleanupTempFolders();
    });

    it("TestDownloadFile", async () => {
        const result = await TestContext.getFileApi().downloadFile(new DownloadFileRequest(TestFile.TableTemplate.GetPath()));

        expect(result.equals(TestContext.getTestFileBuffer(TestFile.TableTemplate))).equal(true);
    });

    it("TestDownloadMissingFile", async () => {
        const error = await TestContext.catchError(TestContext.getFileApi().downloadFile(new DownloadFileRequest(TestFile.NotExist.GetPath())));

        expect(error.status).equal(404);
    });

    it("TestUploadCopyMoveDeleteFile", async () => {
        const api = TestContext.getFileApi();
        const folder = TestContext.newTempFolder();

        // path with characters that must be escaped in the URL
        const path = folder + "/sub folder/name with spaces #1 & 100% \u0141ukasz.odt";
        const uploaded = await api.uploadFile(new UploadFileRequest(path, TestContext.getTestFileBuffer(TestFile.TableTemplate)));
        expect(uploaded).instanceOf(FilesUploadResult);
        expect(uploaded.uploaded.length).equal(1);
        expect(uploaded.errors.length).equal(0);
        expect(await TestContext.exists(path)).equal(true);

        // the content survives the upload and the download
        const downloaded = await api.downloadFile(new DownloadFileRequest(path));
        expect(downloaded.equals(TestContext.getTestFileBuffer(TestFile.TableTemplate))).equal(true);

        const copyPath = folder + "/copy.odt";
        await api.copyFile(new CopyFileRequest(path, copyPath));
        expect(await TestContext.exists(copyPath)).equal(true);

        const movePath = folder + "/moved.odt";
        await api.moveFile(new MoveFileRequest(copyPath, movePath));
        expect(await TestContext.exists(copyPath)).equal(false);
        expect(await TestContext.exists(movePath)).equal(true);

        await api.deleteFile(new DeleteFileRequest(movePath));
        expect(await TestContext.exists(movePath)).equal(false);
        expect(await TestContext.exists(path)).equal(true);
    });
});
