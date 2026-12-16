require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { configDb } = require('./App/Config/ConfigDb');
const { UserRoutes } = require('./App/Routes/UserRoutes');


const app = express();

app.use(express.json());
app.use(cors());


app.use('/api', UserRoutes);


let PORT = process.env.PORT || 4000;

let Sycn = async () =>{

    await configDb();

    app.listen(PORT, () =>{
        console.log(`Server start with http://localhost:${PORT}`)
    })
}

Sycn();