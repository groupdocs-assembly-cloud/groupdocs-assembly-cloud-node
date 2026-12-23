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

import axios, { AxiosResponse, RawAxiosRequestConfig } from "axios";
import { Configuration } from "./configuration";
import { PackageVersion } from "./package_version";

/**
 * Invoke api method
 * @param requestOptions Request parameters
 * @param config Configuration
 * @param skipAuth If enabled, auth is not applied to request
 */
export async function invokeApiMethod(requestOptions: RawAxiosRequestConfig, config: Configuration, skipAuth?: boolean): Promise<AxiosResponse> {
        return await invokeApiMethodInternal(requestOptions, config, skipAuth);
}

/**
 * Encodes a value of a path parameter: every segment is escaped, the "/" separators are kept,
 * so names like "name with spaces #1 & 100%.docx" can not break the request URL
 * @param value path parameter value
 */
export function encodePathParam(value: any): string {
    return String(value).split("/").map((segment) => encodeURIComponent(segment)).join("/");
}

/**
 * Add parameter to query
 * @param url url
 * @param queryParameters queryParameters
 * @param parameterName parameterName
 * @param parameterValue parameterValue
 */
export function addQueryParameterToUrl(url, queryParameters, parameterName, parameterValue) {
    if (parameterValue !== undefined) {
        if (url.indexOf("{" + parameterName + "}") >= 0) {
            url = url.replace("{" + parameterName + "}", String(parameterValue));
        } else {
            queryParameters[parameterName] = String(parameterValue);
        }
    } else {
        url = url.replace("/{" + parameterName + "}", "");
    }

    return url;
}

/**
 * Invoke api method
 * @param requestOptions request parameters
 * @param config Configuration
 * @param skipAuth If enabled, auth is not applied to request
 */
async function invokeApiMethodInternal(requestOptions: RawAxiosRequestConfig, config: Configuration, skipAuth?: boolean): Promise<AxiosResponse> {
    // if (config.debugging === true) {
    //     requestDebug(request, (type, data) => {
    //         const toLog = {};
    //         toLog[type] = data;
    //         console.log(JSON.stringify(toLog, undefined, 2));
    //     });
    // }

    if (!requestOptions.headers) {
        requestOptions.headers = {};
    }

    requestOptions.headers["x-groupdocs-client"] = "node.js sdk";
    requestOptions.headers["x-groupdocs-client-version"] = PackageVersion;

    const auth = config.authentication;
    if (!skipAuth) {
        await auth.applyToRequest(requestOptions, config);
    }

    requestOptions.timeout = config.timeout; // Use timeout from configuration

    return new Promise<AxiosResponse>((resolve, reject) => {
        axios(requestOptions)
        .then((response) => {
            if (response.status >= 200 && response.status <= 299) {
                resolve(response);
            } else {
                reject({ message: response.data, code: response.status, status: response.status });
            }
        })
        .catch((error: any) => {
            const response = error.response;
            if (!response) {
                // no response from the server: network error, timeout, etc.
                reject({ message: error.message || String(error), code: error.code });
                return;
            }

            // "code" is the error code of the service when the response has it, "status" is the HTTP status code
            const status = response.status;
            let bodyContent = response.data;
            if (bodyContent instanceof Buffer || bodyContent instanceof ArrayBuffer) {
                bodyContent = Buffer.from(bodyContent as any).toString("utf8");
            }
            if (typeof bodyContent === "string") {
                try {
                    bodyContent = JSON.parse(bodyContent);
                } catch (parseError) {
                    // the body is not JSON, use the text as the error message
                    reject({ message: bodyContent || response.statusText, code: status, status });
                    return;
                }
            }

            if (bodyContent && bodyContent.error) {
                if (bodyContent.error.message) {
                    reject({ message: bodyContent.error.message, code: bodyContent.error.code, status });
                } else {
                    reject({ message: bodyContent.error, code: status, status });
                }
            } else if (bodyContent && bodyContent.message) {
                reject({ message: bodyContent.message, code: bodyContent.code, status });
            } else {
                reject({ message: bodyContent, code: status, status });
            }
        });
    });
}
