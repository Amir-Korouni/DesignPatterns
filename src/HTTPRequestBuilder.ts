class HttpRequest {
  url?: string;
  method?: string;
  headers?: { [key: string]: string };
  queryParams?: { [key: string]: string };
  body?: { [key: string]: string };
  timeout?: number;
}

interface IHttpRequest {
  setUrl(): void;
  setMethod(): void;
  setHeaders(): void;
  setQueryParam(): void;
  setBody(): void;
  setTimeout(): void;
  getResult(): HttpRequest;
}

class HttpDirector {
  private http: IHttpRequest;
  constructor(httpBuilder: IHttpRequest) {
    this.http = httpBuilder;
  }

  buildHttp(): HttpRequest {
    this.http.setUrl();
    this.http.setMethod();
    this.http.setBody();
    this.http.setHeaders();
    this.http.setQueryParam();
    this.http.setTimeout();
    return this.http.getResult();
  }
}

class PostRequest implements IHttpRequest {
  private http: HttpRequest;

  constructor() {
    this.http = new HttpRequest();
  }
  setUrl(): void {
    this.http.url = "/api/users";
  }
  setMethod(): void {
    this.http.method = "POST";
  }
  setHeaders(): void {
    this.http.headers = {
      ContentType: "application/json",
    };
  }
  setQueryParam(): void {
    null;
  }
  setBody(): void {
    this.http.body = {
      name: "Amir",
      email: "amirkorouni87@gmail.com",
    };
  }
  setTimeout(): void {
    this.http.timeout = 300;
  }
  getResult(): HttpRequest {
    return this.http;
  }
}

class GetRequest implements IHttpRequest {
  private http: HttpRequest;

  constructor() {
    this.http = new HttpRequest();
  }

  setUrl(): void {
    this.http.url = "/api/users";
  }
  setMethod(): void {
    this.http.method = "GET";
  }
  setHeaders(): void {
    this.http.headers = {
      Authorization: "Bearer token",
    };
  }
  setQueryParam(): void {
    this.http.queryParams = {
      page: "1",
    };
  }
  setBody(): void {
    null;
  }
  setTimeout(): void {
    null;
  }
  getResult(): HttpRequest {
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
