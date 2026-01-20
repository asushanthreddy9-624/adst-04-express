const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello, Docker and Node.js in nodejs container! Hello I am Sushanth .');
});

app.get('/about', (req, res) =>{
    res.send('Hello, Docker and Node.js in the about page');
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});