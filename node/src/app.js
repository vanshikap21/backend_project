// server ko create karna 

const express = require('express');

const app = express() ;

const notes = [] ;

// app.use(express.json()) ;

app.post('/notes' , (req , res) => {
    console.log(req.body) ;
    // notes.push(req.body) ;
    // res.status(201).json({ message: 'note created', note: req.body }) ;
})

module.exports = app ;

