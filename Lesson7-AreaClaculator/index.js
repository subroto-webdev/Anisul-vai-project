const express = require('express')
const app = express()
const port = 3000

// ✅ body parser
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html')
})

app.get('/triangle', (req, res) => {
    res.sendFile(__dirname + '/triangle.html')
})

app.post('/triangle', (req, res) => {
    const base = Number(req.body.base)
    const height = Number(req.body.height)

    const area = 0.5 * base * height

    res.send(`<h2>Triangle Area: ${area}</h2>`)
})

app.get('/circle', (req, res) => {
    res.sendFile(__dirname + '/circle.html')
})

app.post('/circle', (req, res) => {
    const radius = Number(req.body.radius)

    const area = Math.PI * radius * radius

    res.send(`<h2>Circle Area: ${area}</h2>`)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})