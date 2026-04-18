// Os module
// const { freemem } = require('os');
// console.log(freemem());

// path module 
const path = require('path')
const extationName = path.extname('index.html')
console.log(extationName);

const jionName = path.join(__dirname + '/../views')
console.log(jionName);
