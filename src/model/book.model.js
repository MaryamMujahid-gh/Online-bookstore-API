const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
title:String,
author:String,
genra :String,
price:Number,
publishedDate:Date,
instock:Boolean
});

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;