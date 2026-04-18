const app = require('./app')
// .env
require('dotenv').config();
const PORT = process.env.PORT;




app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`)
})
