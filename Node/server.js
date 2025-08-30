
const http = require('http');

http.createServer((request, Response) =>{
    Response.end("Hello!");
}).listen(3333,"localhost");
