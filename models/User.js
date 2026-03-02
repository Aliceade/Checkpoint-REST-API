// Bringing in mongoose so I can create a schema
const mongoose = require('mongoose');

// Defining the blueprint for my User data
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number
    }
});

// Exporting this model so I can use it to interact with the database in server.js
module.exports = mongoose.model('User', userSchema);