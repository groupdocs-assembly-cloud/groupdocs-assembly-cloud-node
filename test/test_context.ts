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

import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";

import { AssembleApi, FileApi, FolderApi, InfoApi, StorageApi } from "../src/assembly_api";
import { Configuration } from "../src/configuration";
import { DeleteFolderRequest, ObjectExistsRequest, UploadFileRequest } from "../src/model";
import { TestFile } from "./test_file";

const settings = require("./test_settings.json");

let configuration: Configuration;
let uploadPromise: Promise<void>;
let tempFolders: string[] = [];

/**
 * Returns API base URL: TEST_API_BASE_URL environment variable or test_settings.json value
 */
export function getApiBaseUrl(): string {
    return process.env.TEST_API_BASE_URL || settings.ApiBaseUrl;
}

/**
 * Returns App SID: TEST_APP_SID environment variable or test_settings.json value
 */
export function getAppSid(): string {
    return process.env.TEST_APP_SID || settings.AppSid;
}

/**
 * Returns App key: TEST_APP_KEY environment variable or test_settings.json value
 */
export function getAppKey(): string {
    return process.env.TEST_APP_KEY || settings.AppKey;
}

/**
 * Creates a configuration for the test API
 */
export function createConfiguration(appSid?: string, appKey?: string): Configuration {
    const config = new Configuration(appSid || getAppSid(), appKey || getAppKey());
    config.apiBaseUrl = getApiBaseUrl();
    return config;
}

function getConfiguration(): Configuration {
    if (!configuration) {
        configuration = createConfiguration();
    }

    return configuration;
}

export function getAssembleApi(): AssembleApi {
    return AssembleApi.fromConfig(getConfiguration());
}

export function getFileApi(): FileApi {
    return FileApi.fromConfig(getConfiguration());
}

export function getFolderApi(): FolderApi {
    return FolderApi.fromConfig(getConfiguration());
}

export function getInfoApi(): InfoApi {
    return InfoApi.fromConfig(getConfiguration());
}

export function getStorageApi(): StorageApi {
    return StorageApi.fromConfig(getConfiguration());
}

/**
 * Retrieves content of a test file
 */
export function getTestFileBuffer(file: TestFile): Buffer {
    return fs.readFileSync(path.join(__dirname, "test_files", file.fileName));
}

/**
 * Uploads test files that are not in the storage yet (once per test run)
 */
export function uploadTestFiles(): Promise<void> {
    if (!uploadPromise) {
        uploadPromise = Promise.all(TestFile.GetTestFiles().map(async (file) => {
            const result = await getStorageApi().objectExists(new ObjectExistsRequest(file.GetPath()));
            if (!result.exists) {
                await getFileApi().uploadFile(new UploadFileRequest(file.GetPath(), getTestFileBuffer(file)));
            }
        })).then(() => undefined);
        // allow a retry from the next suite if the upload failed
        uploadPromise.catch(() => { uploadPromise = undefined; });
    }

    return uploadPromise;
}

/**
 * Returns a unique folder name in the storage, the folder is removed by cleanupTempFolders
 */
export function newTempFolder(): string {
    const folder = "assembly-sdk-tests/tmp-" + crypto.randomBytes(6).toString("hex");
    tempFolders.push(folder);
    return folder;
}

/**
 * Removes the folders made by newTempFolder
 */
export async function cleanupTempFolders(): Promise<void> {
    const folders = tempFolders;
    tempFolders = [];
    await Promise.all(folders.map(async (folder) => {
        const result = await getStorageApi().objectExists(new ObjectExistsRequest(folder));
        if (result.exists) {
            await getFolderApi().deleteFolder(new DeleteFolderRequest(folder, undefined, true));
        }
    }));
}

/**
 * Checks if a file or a folder exists in the storage
 */
export async function exists(storagePath: string): Promise<boolean> {
    return (await getStorageApi().objectExists(new ObjectExistsRequest(storagePath))).exists;
}

/**
 * Returns the error a call is rejected with, fails if the call succeeds
 */
export async function catchError(promise: Promise<any>): Promise<any> {
    try {
        await promise;
    } catch (error) {
        return error;
    }

    throw new Error("The call was expected to fail, but it succeeded");
}
