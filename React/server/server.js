const http = require('http');
const students = require('./data');

let app = http.createServer((req, res) => {
    res.writeHead(200);
    res.end(JSON.stringify(students));
});

app.listen(8000, () => {
    console.log(`Server Start http://localhost:8000`)
})