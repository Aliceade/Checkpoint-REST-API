// Importing all the packages I need
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Importing my User model
const User = require('./models/User');

// Configuring dotenv to look for my variables inside the config folder
dotenv.config({ path: './config/.env' });

// Initializing my Express app
const app = express();

// Middleware so my server can understand JSON data in the request body!
app.use(express.json());

// Connecting to my MongoDB database using the URI from my .env file
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Database connection successful!'))
  .catch((err) => console.log('Uh oh, database connection failed:', err));


/* =========================================
   MY REST API ROUTES
   ========================================= */

// 1. GET: RETURN ALL USERS
app.get('/users', async (req, res) => {
    try {
        // Asking mongoose to find every user in the collection
        const users = await User.find();
        res.status(200).json(users);
    } catch (err) {
        // If something goes wrong, I'll send back a 500 error and the message
        res.status(500).json({ message: err.message });
    }
});

// 2. POST: ADD A NEW USER TO THE DATABASE
app.post('/users', async (req, res) => {
    // Grabbing the data sent from the client's request body
    const newUser = new User({
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    });

    try {
        // Saving my new user to the database
        const savedUser = await newUser.save();
        // Sending back a 201 Created status!
        res.status(201).json(savedUser);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 3. PUT: EDIT A USER BY ID
app.put('/users/:id', async (req, res) => {
    try {
        // Finding the user by the ID in the URL and updating them with the new body data
        // { new: true } makes sure it returns the newly updated document, not the old one
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        
        if (!updatedUser) {
            return res.status(404).json({ message: "Can't find that user!" });
        }
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. DELETE: REMOVE A USER BY ID
app.delete('/users/:id', async (req, res) => {
    try {
        // Finding the user by their ID and wiping them from the database
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        
        if (!deletedUser) {
            return res.status(404).json({ message: "Can't find that user to delete!" });
        }
        res.status(200).json({ message: "User successfully deleted!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Starting my server and listening on the port from my .env file
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running and listening on port ${PORT}`);
});