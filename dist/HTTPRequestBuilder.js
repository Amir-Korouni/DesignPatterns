"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class HttpRequest {
    url;
    method;
    headers;
    queryParams;
    body;
    timeout;
}
class HttpDirector {
    http;
    constructor(httpBuilder) {
        this.http = httpBuilder;
    }
    buildHttp() {
        this.http.setUrl();
        this.http.setMethod();
        this.http.setBody();
        this.http.setHeaders();
        this.http.setQueryParam();
        this.http.setTimeout();
        return this.http.getResult();
    }
}
class PostRequest {
    http;
    constructor() {
        this.http = new HttpRequest();
    }
    setUrl() {
        this.http.url = "/api/users";
    }
    setMethod() {
        this.http.method = "POST";
    }
    setHeaders() {
        this.http.headers = {
            ContentType: "application/json",
        };
    }
    setQueryParam() {
        null;
    }
    setBody() {
        this.http.body = {
            name: "Amir",
            email: "amirkorouni87@gmail.com",
        };
    }
    setTimeout() {
        this.http.timeout = 300;
    }
    getResult() {
        return this.http;
    }
}
class GetRequest {
    http;
    constructor() {
        this.http = new HttpRequest();
    }
    setUrl() {
        this.http.url = "/api/users";
    }
    setMethod() {
        this.http.method = "GET";
    }
    setHeaders() {
        this.http.headers = {
            Authorization: "Bearer token",
        };
    }
    setQueryParam() {
        this.http.queryParams = {
            page: "1",
        };
    }
    setBody() {
        null;
    }
    setTimeout() {
        null;
    }
    getResult() {
        return this.http;
    }
}
function clientCode() {
    // POST Request
    const postBuilder = new PostRequest();
    const postDirector = new HttpDirector(postBuilder);
    const postRequest = postDirector.buildHttp();
    // GET Request
    const getBuilder = new GetRequest();
    const getDirector = new HttpDirector(getBuilder);
    const getRequest = getDirector.buildHttp();
    console.log("POST Request:", postRequest);
    console.log("GET Request:", getRequest);
}
clientCode();
//# sourceMappingURL=HTTPRequestBuilder.js.map