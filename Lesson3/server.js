const serv = require('http')
const port = 3000;
const hosname = '127.0.0.1'

const myserver = serv.createServer((req, res) => {
    res.end('This is my first server')

})

myserver.listen(port, hosname, () => {
    console.log(`server is running successfully 
        at http://${hosname}:${port}`)
})

