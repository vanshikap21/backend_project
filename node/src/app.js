// server ko create karna 
// Testing GitDoc auto commit

const express = require('express');

const app = express() ;

const notes = [] ;

// app.use(express.json()) ;
app.use(express.json()) ; // middleware to parse JSON request body

app.post('/notes' , (req , res) => {
    // console.log(req.body) ;
    notes.push(req.body) ; // add the note to the notes array
   
    res.status(201).json({ // send a response with status code 201 (Created) and a message
        message: 'note created'
    }) 
})

app.get('/notes' , (req , res)  => {
    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
})


app.delete('/notes/:index' , (req , res) =>{
    const index = req.params.index ;

    delete notes[index] ;

    res.status(200).json({
        message: "note deleted successfully"
    })

})

app.patch('/notes/:index' , (req , res) => {
    const index = req.params.index ;
    const description = req.body.description ;

    notes[index].title = title ;

    notes[index].description = description ;

    res.status(200).json({
        message: "note updated successfully"
    })  
})

module.exports = app ;

// GitDoc automatic push testing

