const express = require("express");
const router = express.Router();



router.get('/user', (req, res) => {
    res.send('<h1> Hey there how are you</h1')

})
router.get('/register', (req, res) => {
    res.send('<h1> Hey there how are you</h1')

})

router.get('/quarry', (req, res) => {
    const { id, name } = req.query;
    res.send(`<h1>ID: ${id}, Name: ${name}</h1>`);
});

module.exports = router;