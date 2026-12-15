const mongoose = require('mongoose') ; 

function connectDB() {
    mongoose.connect(process.env.MONGO-URL)
    .then(() => {
        console.log('server is connect to db') ;
    }) 
    .catch((err) => {
        console.log('error in connecting to db') ;
        process.exit(1) ;
    })
}

module.exports = connectDB ; 