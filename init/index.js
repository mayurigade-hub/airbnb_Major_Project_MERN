const mongoose = require('mongoose');
const initData = require('./data.js');

const Listing = require('../models/listing.js');

main().then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async () => {
await Listing.deleteMany({});
initData.data = initData.data.map((obj) => ({
    ...obj, owner: '6ae7334de40d51b3877c686d'
}));
await Listing.insertMany(initData.data);
console.log('Database initialized with sample data');
}

initDB();