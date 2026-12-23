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
import { DiscUsage, FileVersions, GetDiscUsageRequest, GetFileVersionsRequest, ObjectExistsRequest, StorageExistsRequest } from "../../src/model";
import * as TestContext from "../test_context";
import { TestFile } from "../test_file";

describe("storage_api", function() {
    this.timeout(120000);

    before(async () => {
        await TestContext.uploadTestFiles();
    });

    it("TestGetDiscUsage", async () => {
        const usage = await TestContext.getStorageApi().getDiscUsage(new GetDiscUsageRequest());

        expect(usage).instanceOf(DiscUsage);
        expect(usage.usedSize).greaterThan(0);
        expect(usage.totalSize).greaterThan(usage.usedSize);
    });

    it("TestStorageExists", async () => {
        const result = await TestContext.getStorageApi().storageExists(new StorageExistsRequest("no-such-storage"));

        expect(result.exists).equal(false);
    });

    it("TestGetFileVersions", async () => {
        const versions = await TestContext.getStorageApi().getFileVersions(new GetFileVersionsRequest(TestFile.TableTemplate.GetPath()));

        expect(versions).instanceOf(FileVersions);
        const latest = versions.value.filter((version) => version.isLatest);
        expect(latest.length).equal(1);
        expect(latest[0].name).equal(TestFile.TableTemplate.fileName);
    });

    it("TestObjectExists", async () => {
        const api = TestContext.getStorageApi();

        const file = await api.objectExists(new ObjectExistsRequest(TestFile.TableTemplate.GetPath()));
        expect(file.exists).equal(true);
        expect(file.isFolder).equal(false);

        const folder = await api.objectExists(new ObjectExistsRequest(TestFile.TableTemplate.folder.replace(/\/$/, "")));
        expect(folder.exists).equal(true);
        expect(folder.isFolder).equal(true);

        const missing = await api.objectExists(new ObjectExistsRequest(TestFile.NotExist.GetPath()));
        expect(missing.exists).equal(false);
    });
});
