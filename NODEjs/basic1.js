const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    console.log(`Client requested: ${req.url}`);

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    // TIME API
    if (pathname === '/time') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`<h2>Current Date & Time:</h2><p>${new Date()}</p>`);
    }

    // CALCULATOR API
    else if (pathname === '/calculate') {
        const a = parseFloat(query.a);
        const b = parseFloat(query.b);

        if (isNaN(a) || isNaN(b)) {
            res.end("Enter values like ?a=10&b=5");
        } else {
            res.end(`
                Sum: ${a + b} <br>
                Difference: ${a - b} <br>
                Product: ${a * b} <br>
                Division: ${b !== 0 ? a / b : 'Cannot divide by zero'}
            `);
        }
    }

    // FILE SYSTEM API
    else if (pathname === '/file') {

        const filePath = path.join(__dirname, 'test.txt');

        fs.writeFileSync(filePath, "Line 1: Hello Achal\nLine 2: Node JS FS Module\nLine 3: Line by Line Read");

        fs.readFile(filePath, 'utf8', (err, data) => {

            if (err) {
                res.end("Error reading file");
                return;
            }

            let lines = data.split('\n');

            res.writeHead(200, { 'Content-Type': 'text/html' });

            lines.forEach(line => {
                res.write(`<p>${line}</p>`);
            });

            res.end();
        });
    }

    // DEFAULT ROUTE
    else {
        res.end(`Requested URL: ${req.url}
            Use:
            /time
            /calculate?a=10&b=5
            /file`);
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});