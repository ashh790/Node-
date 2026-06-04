const mongoose = require('mongoose');

const connectdb = () => {
    mongoose.connect('mongodb://localhost:27017/assignment1')
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.log('Connection Error:', err);
        });
};

module.exports = { connectdb };