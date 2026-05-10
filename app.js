const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

mongoose.connect('mongodb://mongo:27017/mydb')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Note = mongoose.model('Note', {
    text: String
});

app.get('/', async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

app.post('/add', async (req, res) => {
    const note = new Note({
        text: req.body.text
    });

    await note.save();

    res.send("Data Saved");
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});