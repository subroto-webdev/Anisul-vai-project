const express = require('express')
const app = express()
const cookieParser = require('cookie-parser');
const userRoute = require('./routes/users.routers')

// Need for post 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use('/api/user', userRoute);



//Middleware

const Middleware = (req, res, next) => {
    console.log('Welcome Middleware')
    next();
}

// GET Method 

app.get('/', Middleware, (req, res) => {
    console.log('subroto')
    res.send('Hello World! This is home page')

})
app.get('/register', (req, res) => {
    res.status(201)
        .cookie('name', 'subrot', { httpOnly: true })
        .cookie('age', '20')
        .cookie('roll', '800768')
        .send('User registered + cookies set');
});
app.get('/login', (req, res) => {
    res.json({
        message: 'This is login page',
        statusCode: 200
    })
})


// Post Method 
app.post('/post', (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).send('Name is required');
    }

    res.status(200).send(`Welcome ${name}`);
});

// Regular expression

app.get('/user/:id', (req, res) => {
    const id = req.params.id;

    if (!/^\d+$/.test(id)) {
        return res.status(400).send('Invalid ID');
    }

    res.send(id);
});

// .env
// require('dotenv').config();
// const PORT = process.env.PORT;





app.use((req, res) => {
    res.status(404).send('404 not found')
})

module.exports = app;