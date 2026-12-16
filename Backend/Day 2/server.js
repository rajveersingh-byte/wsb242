const express = require('express');
const students = require('./data');

const app = express();

app.use(express.json());


app.get('/', (req, res) =>{
    res.send("Hello, I am Backend")
})

app.get('/student', (req, res) =>{
    res.send(students);
})

app.post('/login', (req, res) =>{

    let {UserName, Password} = req.body;

    if(UserName === "admin" && Password === "admin@123"){
        res.status(201).json({
            status : true,
            message : `${UserName}, Welcome`
        })
    }else{
        res.status(400).json({
            message : "Please check username & Password"
        })
    }

})


const PORT = 8000;


app.listen(PORT, () =>{
    console.log(`Server start with http://localhost:${PORT}`);
})