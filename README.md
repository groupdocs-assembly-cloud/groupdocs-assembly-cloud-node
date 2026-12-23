# GroupDocs.Assembly Cloud Node.js SDK

This repository contains GroupDocs.Assembly Cloud SDK for Node.js source code. This SDK has been developed to help you get started with using our document assembly REST API: build reports and documents from Microsoft Office, OpenDocument, email and text templates using XML or JSON data, and save them as PDF, HTML, images and many other formats.

## Installation

A package `groupdocs-assembly-cloud` is available at [npmjs.com](https://www.npmjs.com/package/groupdocs-assembly-cloud). You can install it with:

```shell
npm install groupdocs-assembly-cloud
```

### Create an account
Creating an account is very simple. Go to Dashboard to create a free account.
We’re using Single Sign On across our websites, therefore, if you already have an account with our services, you can use it to also access the [Dashboard](https://dashboard.groupdocs.cloud).

### Create an API client app
Before you can make any requests to GroupDocs Cloud API you need to get a Client Id and a Client Secret. This will be used to invoke GroupDocs Cloud API. You can get it by creating a new [Application](https://dashboard.groupdocs.cloud/applications).

## Assemble document

The template and the data are sent in the request, nothing is read from or written to storage. The extension of the template file name tells the template format.

```js
"use strict";
global.assembly_cloud = require("groupdocs-assembly-cloud");
global.fs = require("fs");

global.clientId = "XXXX-XXXX-XXXX-XXXX";
global.clientSecret = "XXXXXXXXXXXXXXXX";

const config = new assembly_cloud.Configuration(clientId, clientSecret);
config.apiBaseUrl = "https://api.groupdocs.cloud";

global.assembleApi = assembly_cloud.AssembleApi.fromConfig(config);

(async () => {
    let template = fs.readFileSync("./template.docx");
    let data = fs.readFileSync("./data.json", "utf8");

    // the last parameter is optional: the culture to format numbers, dates and currency, the server culture by default
    let request = new assembly_cloud.AssembleDocumentDirectRequest("pdf", template, "template.docx", data, "en-US");
    let result = await assembleApi.assembleDocumentDirect(request);
    console.log("Document assembled: " + result.length + " bytes");
    fs.writeFileSync("./report.pdf", result);
})();
```

## Assemble document using cloud storage

```js
"use strict";
global.assembly_cloud = require("groupdocs-assembly-cloud");
global.fs = require("fs");

global.clientId = "XXXX-XXXX-XXXX-XXXX";
global.clientSecret = "XXXXXXXXXXXXXXXX";

const config = new assembly_cloud.Configuration(clientId, clientSecret);
config.apiBaseUrl = "https://api.groupdocs.cloud";

global.assembleApi = assembly_cloud.AssembleApi.fromConfig(config);
global.fileApi = assembly_cloud.FileApi.fromConfig(config);

(async () => {
    // Upload the template to cloud storage
    let template = fs.readFileSync("./template.docx");
    await fileApi.uploadFile(new assembly_cloud.UploadFileRequest("templates/template.docx", template));

    // Assemble, with outputPath the document is saved to the storage and the result describes the saved file in JSON,
    // without outputPath the result is the document itself
    let options = new assembly_cloud.AssembleOptions({
        templateFileInfo: new assembly_cloud.TemplateFileInfo({ filePath: "templates/template.docx" }),
        saveFormat: "pdf",
        reportData: fs.readFileSync("./data.json", "utf8"),
        outputPath: "reports/report.pdf",
    });
    let result = await assembleApi.assembleDocument(new assembly_cloud.AssembleDocumentRequest(options));
    console.log("Document saved: " + JSON.parse(result.toString("utf8")).path);

    // Download result
    let report = await fileApi.downloadFile(new assembly_cloud.DownloadFileRequest("reports/report.pdf"));
    console.log("Downloaded: " + report.length + " bytes");
})();
```

## Error handling

When a call fails, the promise is rejected with an object that has `message`, `code` and `status` properties: `message` is the error message of the service, `code` is the error code of the service (or the HTTP status code when the service did not send one), `status` is the HTTP status code of the response. When there is no response (the service is not reachable, timeout), `message` and `code` describe the connection error.

```js
try {
    await assembleApi.assembleDocument(request);
} catch (error) {
    if (error.status === 400) {
        console.log("Invalid request: " + error.message);
    }
}
```

## Upgrading from version 21.1 and earlier

Version 26.12 has the same structure as the other GroupDocs Cloud SDKs for Node.js, which changes the public interface:

| Before | Now |
| --- | --- |
| `new AssemblyApi(appSid, appKey, baseUrl)` | `AssembleApi.fromKeys(appSid, appKey)` or `AssembleApi.fromConfig(config)`, the same for `FileApi`, `FolderApi`, `InfoApi` and `StorageApi` |
| `new Configuration(appSid, appKey, baseUrl, debugMode)`, `baseUrl` | `new Configuration(appSid, appKey)`, `config.apiBaseUrl` |
| `api.assembleDocument(request)` and other file, folder and storage methods of `AssemblyApi` | the methods are in `AssembleApi`, `InfoApi`, `FileApi`, `FolderApi` and `StorageApi` |
| `new AssembleDocumentRequest({ assembleOptions })` | `new AssembleDocumentRequest(assembleOptions)`, the parameters of all requests are passed to the constructor |
| a result is `{ response, body }` | a result is the body: a `Buffer` for documents and files, a model for the others |
| `FileFormatsResponse`, `FormatCollection` | `FormatsResult` |
| `dist/api.js` | `lib/assembly_api.js` |

New in 26.12: `AssembleApi.assembleDocumentDirect` assembles a document from a template and data sent in the request, `culture` of `AssembleOptions` sets the culture used to format numbers, dates and currency.

## Running tests

Unit tests in `test/test_client.ts` do not require a cloud connection. Tests in the `test/api` folder call the API: set your Client Id and Client Secret in `TEST_APP_SID` and `TEST_APP_KEY` environment variables (`TEST_API_BASE_URL` sets the API URL) or in `test/test_settings.json`:

```shell
npm install
TEST_APP_SID=XXXX-XXXX-XXXX-XXXX TEST_APP_KEY=XXXXXXXXXXXXXXXX npm test
```

## Licensing

GroupDocs.Assembly Cloud Node.js SDK licensed under [MIT License](LICENSE).

## Resources
+ [**Website**](https://www.groupdocs.cloud)
+ [**Product Home**](https://products.groupdocs.cloud/assembly)
+ [**Documentation**](https://docs.groupdocs.cloud/assembly)
+ [**Free Support Forum**](https://forum.groupdocs.cloud/c/assembly)
+ [**Blog**](https://blog.groupdocs.cloud/categories/groupdocs.assembly-cloud-product-family/)

## Contact Us

Your feedback is very important to us. Please feel free to contact us using our [Support Forums](https://forum.groupdocs.cloud/c/assembly).
