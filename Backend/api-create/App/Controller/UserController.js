const { UserModel } = require("../Model/User");

const UserCreate = async (req, res) =>{
    try{

        let {UserName, Email, PhoneNumber, DOB, Message} = req.body;

        let InsertObj = {UserName, Email, PhoneNumber, DOB, Message};

        let Data = await UserModel.insertOne(InsertObj);

        if(!Data){
            return res.status(400).json({
                _message : "Data not provide from frontend face"
            })
        }

        res.status(201).json({
            status : true,
            _message : "Data Insert",
            _data : Data
        })

    }
    catch(error){
        res.status(500).json({
            status : false,
            _message : "Internal Error",
            _error : error.message
        })
    }

}

const UserView = async (req, res) =>{

}


const UserSingle = async (req, res) =>{

}


const UserUpdate = async (req, res) =>{

}


const UserDelete = async (req, res) =>{

}



module.exports = {UserCreate, UserView, UserSingle, UserUpdate, UserDelete};