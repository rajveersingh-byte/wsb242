const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({

    UserName : {
        type : String,
        required : [true, "Please File Require Name Fields"]
    },

    Email : {
        type : String
    },

    PhoneNumber : {
        type : String
    },

    DOB : {
        type : String
    },

    Message : {
        type : String
    },

    created_at : {
        type : Date,
        default : Date.now()
    },

    updated_at : {
         type : Date,
        default : Date.now()
    }

});

const UserModel = mongoose.model('user', UserSchema);

module.exports = {UserModel};