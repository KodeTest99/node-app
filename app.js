const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const page = readFileSync(join(__dirname, 'index.html'));
const port = Number(process.env.PORT) || 3000;

const server = createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;

    if (request.method !== 'GET' || (pathname !== '/' && pathname !== '/index.html')) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Page not found');
        return;
    }

    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(page);
});

server.listen(port, '0.0.0.0', () => {
    console.log(`Node.js app running on port ${port}`);
});
