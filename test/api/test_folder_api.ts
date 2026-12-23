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
    CopyFolderRequest, CreateFolderRequest, DeleteFolderRequest, FilesList, GetFilesListRequest, MoveFolderRequest,
} from "../../src/model";
import * as TestContext from "../test_context";
import { TestFile } from "../test_file";

describe("folder_api", function() {
    this.timeout(120000);

    before(async () => {
        await TestContext.uploadTestFiles();
    });

    afterEach(async () => {
        await TestContext.cleanupTempFolders();
    });

    it("TestGetFilesList", async () => {
        const list = await TestContext.getFolderApi().getFilesList(new GetFilesListRequest(TestFile.TableTemplate.folder.replace(/\/$/, "")));

        expect(list).instanceOf(FilesList);
        const found = list.value.filter((file) => file.name === TestFile.TableTemplate.fileName);
        expect(found.length).equal(1);
        expect(found[0].isFolder).equal(false);
        expect(found[0].size).greaterThan(0);
        expect(found[0].modifiedDate).instanceOf(Date);
    });

    it("TestCreateCopyMoveDeleteFolder", async () => {
        const api = TestContext.getFolderApi();
        const folder = TestContext.newTempFolder();

        const source = folder + "/source folder";
        await api.createFolder(new CreateFolderRequest(source));
        expect(await TestContext.exists(source)).equal(true);

        const copied = folder + "/copied";
        await api.copyFolder(new CopyFolderRequest(source, copied));
        expect(await TestContext.exists(copied)).equal(true);

        const moved = folder + "/moved";
        await api.moveFolder(new MoveFolderRequest(copied, moved));
        expect(await TestContext.exists(copied)).equal(false);
        expect(await TestContext.exists(moved)).equal(true);

        await api.deleteFolder(new DeleteFolderRequest(moved, undefined, true));
        expect(await TestContext.exists(moved)).equal(false);
        expect(await TestContext.exists(source)).equal(true);
    });
});
