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

/**
 * Describes test file: it is stored locally in test/test_files/<fileName> and in the cloud storage at <folder><fileName>
 */
export class TestFile {

    /**
     * ODT template with a table
     */
    public static TableTemplate: TestFile = new TestFile("TableFeatures.odt", "assembly-sdk-tests/");

    /**
     * JSON data for the template with a table
     */
    public static TableData: TestFile = new TestFile("TableData.json", "assembly-sdk-tests/");

    /**
     * File that should not exist in storage
     */
    public static NotExist: TestFile = new TestFile("not-exist.odt", "assembly-sdk-tests/");

    /**
     * Files to upload to the storage before the tests
     */
    public static GetTestFiles(): TestFile[] {
        return [TestFile.TableTemplate, TestFile.TableData];
    }

    /**
     * File name
     */
    public fileName: string;

    /**
     * Folder where file is located
     */
    public folder: string;

    private constructor(fileName: string, folder: string) {
        this.fileName = fileName;
        this.folder = folder;
    }

    /**
     * Returns test file path in the storage
     */
    public GetPath(): string {
        return this.folder + this.fileName;
    }
}
