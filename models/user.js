const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    }
});

//we are not defining the username and password fields in the schema because passport-local-mongoose will automatically add them to the schema for us. It will also handle hashing and salting the password, so we don't have to worry about that.

userSchema.plugin(passportLocalMongoose);
const User = mongoose.model('User', userSchema);
module.exports = User;