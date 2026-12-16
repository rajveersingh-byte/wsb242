const express = require('express');
const { ConfigDb } = require('./App/Config/ConfigDb');

const app = express();


let PORT = 8000;

let Syan = async () =>{

    ConfigDb();

    app.listen(PORT, () =>{
    console.log(`Server start with http://localhost:${PORT}`);
})
}

Syan();