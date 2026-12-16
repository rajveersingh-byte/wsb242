const mongoose = require('mongoose');

let ConfigDb = async () =>{
    try{

        await mongoose.connect('mongodb://localhost:27017/wsb242');
        console.log("Dd connected")

    }
    catch(error){
        console.log(`DB No Connected`)
        console.log(error.message)
    }
}

module.exports = {ConfigDb};