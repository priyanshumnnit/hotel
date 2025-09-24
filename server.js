const express = require('express'); 
const db = require('./db');
const app = express(); 
const bodyParser = require('body-parser');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


 const personRoutes = require('./routes/personRoutes');
const Person = require('./models/person');
const MenuItem = require('./models/Menu');

// Root route
app.get('/', (req, res) => { 
    res.send({
        name: "John",
        age: 30,
        city: "New York"
    });
});

// About route
app.get('/about', (req, res) => { 
    res.send('About Page'); 
});

 
 app.use('/', personRoutes);

// Get all people
app.get('/person', async (req, res) => {
    try {
        const people = await Person.find();    
        res.status(200).send(people);
    } catch (err) {
        res.status(500).send({ message: "error" });
    } 
});

// Start server
app.listen(3000, () => { 
    console.log('Server is running on http://localhost:3000'); 
});
