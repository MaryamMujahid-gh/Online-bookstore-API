const mongoose = require('mongoose');

async function connectDB() {
await mongoose.connect("mongodb://maryammujahid090_db_user:bookstore@ac-1dvkiku-shard-00-00.ey09glg.mongodb.net:27017,ac-1dvkiku-shard-00-01.ey09glg.mongodb.net:27017,ac-1dvkiku-shard-00-02.ey09glg.mongodb.net:27017/DB1?ssl=true&replicaSet=atlas-oor4yv-shard-0&authSource=admin&appName=Cluster0");
 console.log("Connected DB Name:", mongoose.connection.name);
};
module.exports = connectDB;