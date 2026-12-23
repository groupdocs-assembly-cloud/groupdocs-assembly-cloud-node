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
import { Format, FormatsResult, GetSupportedFileFormatsRequest } from "../../src/model";
import * as TestContext from "../test_context";

describe("info_api", function() {
    this.timeout(60000);

    it("TestGetSupportedFileFormats", async () => {
        const result = await TestContext.getInfoApi().getSupportedFileFormats(new GetSupportedFileFormatsRequest());

        expect(result).instanceOf(FormatsResult);
        const docx = result.formats.filter((format) => format.extension === ".docx");
        expect(docx.length).equal(1);
        expect(docx[0]).instanceOf(Format);
        expect(docx[0].fileFormat).equal("Microsoft Word");
    });
});
