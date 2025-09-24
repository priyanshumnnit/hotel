const express = require('express');

const router = express.Router();
const Person = require('../models/person');
 

 

// Create person
router.post('/person', async (req, res) => {
    try {
        const data = req.body; 
        const person = new Person(data);
        await person.save();  
        res.status(201).send("hogya bhai");
    } catch (err) { 
        res.status(500).send({ message: "error" });
    }
});
router.get('/person/:workType', async (req, res) => {
    try {
        const workType = req.params.workType; 
        const people = await Person.find({ work: workType });    
        res.status(200).send(people);
    } catch (err) {
        res.status(500).send({ message: "error" });
    } 
});
router.put('/person/:id', async (req, res) => {
    try {
        const id = req.params.id; 
        const data = req.body; 
        const person = await Person.findByIdAndUpdate(id, data, { new: true });
        if (!person) {
            return res.status(404).send({ message: "Person not found" });
        }               
        res.status(200).send(person);
    } catch (err) {
        res.status(500).send({ message: "error" });
    }   
});

router.delete('/person/:id', async (req, res) => {
    try {
        const id = req.params.id;       
        const person = await Person.findByIdAndDelete(id);
        if (!person) {
            return res.status(404).send({ message: "Person not found" });
        }

        res.status(200).send({ message: "Person deleted successfully" });
    } catch (err) {
        res.status(500).send({ message: "error" });
    }
}
);





module.exports = router;
 