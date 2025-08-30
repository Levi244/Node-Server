
import http from 'node:http';

const PORT = 3333;

const server = http.createServer((request, Response) =>{
   
    const url = request.url;
    const method = request.method;
    
    Response.setHeader("Content-Type", "Text/plain; charset=utf8");

    Response.write(`requisição na url: ${url}
        requisição no método ${method}
        `)

    Response.end();
});

server.listen(PORT, "localhost", () => {
    console.log(`server running at http://localhost:$(PORT).`)
});
