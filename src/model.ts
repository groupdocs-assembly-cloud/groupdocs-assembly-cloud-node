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

export class ApiError {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "code",
            baseName: "code",
            type: "string",
        },
        {
            name: "message",
            baseName: "message",
            type: "string",
        },
        {
            name: "description",
            baseName: "description",
            type: "string",
        },
        {
            name: "dateTime",
            baseName: "dateTime",
            type: "Date",
        },
        {
            name: "innerError",
            baseName: "innerError",
            type: "ApiError",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return ApiError.attributeTypeMap;
    }

    public code: string;

    public message: string;

    public description: string;

    public dateTime: Date;

    public innerError: ApiError;

    public constructor(init?: Partial<ApiError>) {

        Object.assign(this, init);
    }
}

export class ApiErrorResponse {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "requestId",
            baseName: "requestId",
            type: "string",
        },
        {
            name: "error",
            baseName: "error",
            type: "ApiError",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return ApiErrorResponse.attributeTypeMap;
    }

    public requestId: string;

    public error: ApiError;

    public constructor(init?: Partial<ApiErrorResponse>) {

        Object.assign(this, init);
    }
}

/**
 * Assemble options data which is using for specifying assemble options, like template name, save format, report data and etc.
 */
// tslint:disable: completed-docs
export class AssembleOptions {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "templateFileInfo",
            baseName: "templateFileInfo",
            type: "TemplateFileInfo",
        },
        {
            name: "saveFormat",
            baseName: "saveFormat",
            type: "string",
        },
        {
            name: "reportData",
            baseName: "reportData",
            type: "string",
        },
        {
            name: "outputPath",
            baseName: "outputPath",
            type: "string",
        },
        {
            name: "culture",
            baseName: "culture",
            type: "string",
        }];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return AssembleOptions.attributeTypeMap;
    }

    /**
     * Gets or sets the template name which is located on storage.
     */
    public templateFileInfo: TemplateFileInfo;

    /**
     * Gets or sets a save format for assembled document.
     */
    public saveFormat: string;

    /**
     * Gets or sets a data for report.
     */
    public reportData: string;

    /**
     * Gets or sets result path of a built document.
     */
    public outputPath: string;

    /**
     * Gets or sets a name of the culture which is used to format numbers, dates and currency in the document, e.g. "en-US" or "de-DE". The server culture is used by default.
     */
    public culture: string;

    public constructor(init?: Partial<AssembleOptions>) {
        Object.assign(this, init);
    }
}

/**
 * Class for disc space information.
 */
// tslint:disable: completed-docs
export class DiscUsage {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "usedSize",
            baseName: "usedSize",
            type: "number",
        },
        {
            name: "totalSize",
            baseName: "totalSize",
            type: "number",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return DiscUsage.attributeTypeMap;
    }

    /**
     * Application used disc space.
     */
    public usedSize: number;

    /**
     * Total disc space.
     */
    public totalSize: number;

    public constructor(init?: Partial<DiscUsage>) {

        Object.assign(this, init);
    }
}

/**
 * The error details
 */
// tslint:disable: completed-docs
export class ErrorDetails {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "requestId",
            baseName: "requestId",
            type: "string",
        },
        {
            name: "date",
            baseName: "date",
            type: "Date",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return ErrorDetails.attributeTypeMap;
    }

    /**
     * The request id
     */
    public requestId: string;

    /**
     * Date
     */
    public date: Date;

    public constructor(init?: Partial<ErrorDetails>) {

        Object.assign(this, init);
    }
}

/**
 * File versions FileVersion.
 */
// tslint:disable: completed-docs
export class FileVersions {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "value",
            baseName: "value",
            type: "Array<FileVersion>",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return FileVersions.attributeTypeMap;
    }

    /**
     * File versions FileVersion.
     */
    public value: Array<FileVersion>;

    public constructor(init?: Partial<FileVersions>) {

        Object.assign(this, init);
    }
}

/**
 * Files list
 */
// tslint:disable: completed-docs
export class FilesList {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "value",
            baseName: "value",
            type: "Array<StorageFile>",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return FilesList.attributeTypeMap;
    }

    /**
     * Files and folders contained by folder StorageFile.
     */
    public value: Array<StorageFile>;

    public constructor(init?: Partial<FilesList>) {

        Object.assign(this, init);
    }
}

/**
 * File upload result
 */
// tslint:disable: completed-docs
export class FilesUploadResult {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "uploaded",
            baseName: "uploaded",
            type: "Array<string>",
        },
        {
            name: "errors",
            baseName: "errors",
            type: "Array<Error>",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return FilesUploadResult.attributeTypeMap;
    }

    /**
     * List of uploaded file names
     */
    public uploaded: Array<string>;

    /**
     * List of errors.
     */
    public errors: Array<Error>;

    public constructor(init?: Partial<FilesUploadResult>) {

        Object.assign(this, init);
    }
}

/**
 * File-format
 */
// tslint:disable: completed-docs
export class Format {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "extension",
            baseName: "extension",
            type: "string",
        },
        {
            name: "fileFormat",
            baseName: "fileFormat",
            type: "string",
        }];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return Format.attributeTypeMap;
    }

    /**
     * File extension
     */
    public extension: string;

    /**
     * File format
     */
    public fileFormat: string;

    public constructor(init?: Partial<Format>) {
        Object.assign(this, init);
    }
}

/**
 * Describes object which contains list of supported file formats.
 */
// tslint:disable: completed-docs
export class FormatsResult {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "formats",
            baseName: "formats",
            type: "Array<Format>",
        }];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return FormatsResult.attributeTypeMap;
    }

    /**
     * Supported file formats.
     */
    public formats: Array<Format>;

    public constructor(init?: Partial<FormatsResult>) {
        Object.assign(this, init);
    }
}

/**
 * Error
 */
// tslint:disable: completed-docs
export class ModelError {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "code",
            baseName: "code",
            type: "string",
        },
        {
            name: "message",
            baseName: "message",
            type: "string",
        },
        {
            name: "description",
            baseName: "description",
            type: "string",
        },
        {
            name: "innerError",
            baseName: "innerError",
            type: "ErrorDetails",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return ModelError.attributeTypeMap;
    }

    /**
     * Code
     */
    public code: string;

    /**
     * Message
     */
    public message: string;

    /**
     * Description
     */
    public description: string;

    /**
     * Inner Error
     */
    public innerError: ErrorDetails;

    public constructor(init?: Partial<ModelError>) {

        Object.assign(this, init);
    }
}

/**
 * Object exists
 */
// tslint:disable: completed-docs
export class ObjectExist {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "exists",
            baseName: "exists",
            type: "boolean",
        },
        {
            name: "isFolder",
            baseName: "isFolder",
            type: "boolean",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return ObjectExist.attributeTypeMap;
    }

    /**
     * Indicates that the file or folder exists.
     */
    public exists: boolean;

    /**
     * True if it is a folder, false if it is a file.
     */
    public isFolder: boolean;

    public constructor(init?: Partial<ObjectExist>) {

        Object.assign(this, init);
    }
}

/**
 * Storage exists
 */
// tslint:disable: completed-docs
export class StorageExist {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "exists",
            baseName: "exists",
            type: "boolean",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return StorageExist.attributeTypeMap;
    }

    /**
     * Shows that the storage exists.
     */
    public exists: boolean;

    public constructor(init?: Partial<StorageExist>) {

        Object.assign(this, init);
    }
}

/**
 * File or folder information
 */
// tslint:disable: completed-docs
export class StorageFile {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "name",
            baseName: "name",
            type: "string",
        },
        {
            name: "isFolder",
            baseName: "isFolder",
            type: "boolean",
        },
        {
            name: "modifiedDate",
            baseName: "modifiedDate",
            type: "Date",
        },
        {
            name: "size",
            baseName: "size",
            type: "number",
        },
        {
            name: "path",
            baseName: "path",
            type: "string",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return StorageFile.attributeTypeMap;
    }

    /**
     * File or folder name.
     */
    public name: string;

    /**
     * True if it is a folder.
     */
    public isFolder: boolean;

    /**
     * File or folder last modified DateTime.
     */
    public modifiedDate: Date;

    /**
     * File or folder size.
     */
    public size: number;

    /**
     * File or folder path.
     */
    public path: string;

    public constructor(init?: Partial<StorageFile>) {

        Object.assign(this, init);
    }
}

/**
 * TemplateFileInfo dto.
 */
// tslint:disable: completed-docs
export class TemplateFileInfo {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "filePath",
            baseName: "filePath",
            type: "string",
        },
        {
            name: "storageName",
            baseName: "storageName",
            type: "string",
        },
        {
            name: "versionId",
            baseName: "versionId",
            type: "string",
        },
        {
            name: "password",
            baseName: "password",
            type: "string",
        }];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return TemplateFileInfo.attributeTypeMap;
    }

    /**
     * Gets or sets path to file.
     */
    public filePath: string;

    /**
     * Gets or sets the name of storage.
     */
    public storageName: string;

    /**
     * Gets or sets the name of storage.
     */
    public versionId: string;

    /**
     * Gets or sets the password.
     */
    public password: string;

    public constructor(init?: Partial<TemplateFileInfo>) {
        Object.assign(this, init);
    }
}

/**
 * File Version
 */
// tslint:disable: completed-docs
export class FileVersion extends StorageFile {

    /**
     * Attribute type map
     */
    public static attributeTypeMap: Array<{name: string, baseName: string, type: string}> = [
        {
            name: "versionId",
            baseName: "versionId",
            type: "string",
        },
        {
            name: "isLatest",
            baseName: "isLatest",
            type: "boolean",
        }    ];

    /**
     * Returns attribute type map
     */
    public static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(FileVersion.attributeTypeMap);
    }

    /**
     * File Version ID.
     */
    public versionId: string;

    /**
     * Specifies whether the file is (true) or is not (false) the latest version of an file.
     */
    public isLatest: boolean;

    public constructor(init?: Partial<FileVersion>) {
        super(init);
        Object.assign(this, init);
    }
}

const enumsMap = {};

const typeMap = {
    ApiError,
    ApiErrorResponse,
    AssembleOptions,
    DiscUsage,
    ErrorDetails,
    FileVersion,
    FileVersions,
    FilesList,
    FilesUploadResult,
    Format,
    FormatsResult,
    ModelError,
    ObjectExist,
    StorageExist,
    StorageFile,
    TemplateFileInfo,
};

export {enumsMap, typeMap};

/**
 * Request model for AssembleDocument operation.
 */
export class AssembleDocumentRequest {
    /**
     * Assemble Options. It should be JSON or XML with TemplateFileInfo, SaveFormat, ReportData and etc.
     */
    public assembleOptions: AssembleOptions;

    public constructor(assembleOptions: AssembleOptions) {
        this.assembleOptions = assembleOptions;
    }
}

/**
 * Request model for AssembleDocumentDirect operation.
 */
export class AssembleDocumentDirectRequest {
    /**
     * Save format of the document, e.g. pdf or docx.
     */
    public saveFormat: string;

    /**
     * Template file. Its extension tells the template format, e.g. template.docx.
     */
    public template: Buffer;

    /**
     * Template file name, e.g. template.docx. Its extension tells the template format.
     */
    public templateFileName: string;

    /**
     * Report data, JSON or XML.
     */
    public reportData: string;

    /**
     * Name of the culture which is used to format numbers, dates and currency in the document, e.g. "en-US" or "de-DE". The server culture is used by default.
     */
    public culture: string;

    public constructor(saveFormat: string, template: Buffer, templateFileName: string, reportData: string, culture?: string) {
        this.saveFormat = saveFormat;
        this.template = template;
        this.templateFileName = templateFileName;
        this.reportData = reportData;
        this.culture = culture;
    }
}

/**
 * Request model for CopyFile operation.
 */
export class CopyFileRequest {
    /**
     * Source file path e.g. '/folder/file.ext'
     */
    public srcPath: string;

    /**
     * Destination file path
     */
    public destPath: string;

    /**
     * Source storage name
     */
    public srcStorageName: string;

    /**
     * Destination storage name
     */
    public destStorageName: string;

    /**
     * File version ID to copy
     */
    public versionId: string;

    public constructor(srcPath: string, destPath: string, srcStorageName?: string, destStorageName?: string, versionId?: string) {
        this.srcPath = srcPath;
        this.destPath = destPath;
        this.srcStorageName = srcStorageName;
        this.destStorageName = destStorageName;
        this.versionId = versionId;
    }
}

/**
 * Request model for DeleteFile operation.
 */
export class DeleteFileRequest {
    /**
     * File path e.g. '/folder/file.ext'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    /**
     * File version ID to delete
     */
    public versionId: string;

    public constructor(path: string, storageName?: string, versionId?: string) {
        this.path = path;
        this.storageName = storageName;
        this.versionId = versionId;
    }
}

/**
 * Request model for DownloadFile operation.
 */
export class DownloadFileRequest {
    /**
     * File path e.g. '/folder/file.ext'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    /**
     * File version ID to download
     */
    public versionId: string;

    public constructor(path: string, storageName?: string, versionId?: string) {
        this.path = path;
        this.storageName = storageName;
        this.versionId = versionId;
    }
}

/**
 * Request model for MoveFile operation.
 */
export class MoveFileRequest {
    /**
     * Source file path e.g. '/src.ext'
     */
    public srcPath: string;

    /**
     * Destination file path e.g. '/dest.ext'
     */
    public destPath: string;

    /**
     * Source storage name
     */
    public srcStorageName: string;

    /**
     * Destination storage name
     */
    public destStorageName: string;

    /**
     * File version ID to move
     */
    public versionId: string;

    public constructor(srcPath: string, destPath: string, srcStorageName?: string, destStorageName?: string, versionId?: string) {
        this.srcPath = srcPath;
        this.destPath = destPath;
        this.srcStorageName = srcStorageName;
        this.destStorageName = destStorageName;
        this.versionId = versionId;
    }
}

/**
 * Request model for UploadFile operation.
 */
export class UploadFileRequest {
    /**
     * Path where to upload including filename and extension e.g. /file.ext or /Folder 1/file.ext             If the content is multipart and path does not contains the file name it tries to get them from filename parameter             from Content-Disposition header.
     */
    public path: string;

    /**
     * File to upload
     */
    public file: Buffer;

    /**
     * Storage name
     */
    public storageName: string;

    public constructor(path: string, file: Buffer, storageName?: string) {
        this.path = path;
        this.file = file;
        this.storageName = storageName;
    }
}

/**
 * Request model for CopyFolder operation.
 */
export class CopyFolderRequest {
    /**
     * Source folder path e.g. '/src'
     */
    public srcPath: string;

    /**
     * Destination folder path e.g. '/dst'
     */
    public destPath: string;

    /**
     * Source storage name
     */
    public srcStorageName: string;

    /**
     * Destination storage name
     */
    public destStorageName: string;

    public constructor(srcPath: string, destPath: string, srcStorageName?: string, destStorageName?: string) {
        this.srcPath = srcPath;
        this.destPath = destPath;
        this.srcStorageName = srcStorageName;
        this.destStorageName = destStorageName;
    }
}

/**
 * Request model for CreateFolder operation.
 */
export class CreateFolderRequest {
    /**
     * Folder path to create e.g. 'folder_1/folder_2/'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    public constructor(path: string, storageName?: string) {
        this.path = path;
        this.storageName = storageName;
    }
}

/**
 * Request model for DeleteFolder operation.
 */
export class DeleteFolderRequest {
    /**
     * Folder path e.g. '/folder'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    /**
     * Enable to delete folders, subfolders and files
     */
    public recursive: boolean;

    public constructor(path: string, storageName?: string, recursive?: boolean) {
        this.path = path;
        this.storageName = storageName;
        this.recursive = recursive;
    }
}

/**
 * Request model for GetFilesList operation.
 */
export class GetFilesListRequest {
    /**
     * Folder path e.g. '/folder'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    public constructor(path: string, storageName?: string) {
        this.path = path;
        this.storageName = storageName;
    }
}

/**
 * Request model for MoveFolder operation.
 */
export class MoveFolderRequest {
    /**
     * Folder path to move e.g. '/folder'
     */
    public srcPath: string;

    /**
     * Destination folder path to move to e.g '/dst'
     */
    public destPath: string;

    /**
     * Source storage name
     */
    public srcStorageName: string;

    /**
     * Destination storage name
     */
    public destStorageName: string;

    public constructor(srcPath: string, destPath: string, srcStorageName?: string, destStorageName?: string) {
        this.srcPath = srcPath;
        this.destPath = destPath;
        this.srcStorageName = srcStorageName;
        this.destStorageName = destStorageName;
    }
}

/**
 * Request model for GetSupportedFileFormats operation.
 */
export class GetSupportedFileFormatsRequest {
}

/**
 * Request model for GetDiscUsage operation.
 */
export class GetDiscUsageRequest {
    /**
     * Storage name
     */
    public storageName: string;

    public constructor(storageName?: string) {
        this.storageName = storageName;
    }
}

/**
 * Request model for GetFileVersions operation.
 */
export class GetFileVersionsRequest {
    /**
     * File path e.g. '/file.ext'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    public constructor(path: string, storageName?: string) {
        this.path = path;
        this.storageName = storageName;
    }
}

/**
 * Request model for ObjectExists operation.
 */
export class ObjectExistsRequest {
    /**
     * File or folder path e.g. '/file.ext' or '/folder'
     */
    public path: string;

    /**
     * Storage name
     */
    public storageName: string;

    /**
     * File version ID
     */
    public versionId: string;

    public constructor(path: string, storageName?: string, versionId?: string) {
        this.path = path;
        this.storageName = storageName;
        this.versionId = versionId;
    }
}

/**
 * Request model for StorageExists operation.
 */
export class StorageExistsRequest {
    /**
     * Storage name
     */
    public storageName: string;

    public constructor(storageName: string) {
        this.storageName = storageName;
    }
}
