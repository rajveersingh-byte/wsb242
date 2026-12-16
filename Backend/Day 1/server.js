const http = require('http');
const students = require('./data');

const app = http.createServer((req, res) =>{
    res.writeHead(200)
    res.end(JSON.stringify(students));
});


app.listen(8000, () =>{
    console.log('Server Start with http://localhost:8000');
})