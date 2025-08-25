// Example server configuration (Node.js with Express)
const express = require('express');
const app = express();

app.use(express.static('public')); // Serve static files from the 'public' directory

app.get('*.jsx', (req, res) => {
    res.type('application/javascript'); // Set the correct MIME type
    res.sendFile(req.path, { root: __dirname });
});

app.listen(5500, () => {
    console.log('Server is running on http://localhost:5500');
});