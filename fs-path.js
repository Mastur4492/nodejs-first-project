const fs = require('fs')
const path = require('path')
fs.writeFileSync('intro.html', "<h2>web development2</h2>")
const result = fs.readFileSync('intro.html', 'utf-8')
console.log('result: ', result);

fs.writeFile('test.txt', 'hello2 test', (err) => {
    if (err) { console.log(err) }
    else { console.log("file created") }
})

fs.readFile('test.txt', 'utf8', (err, content) => {
    if (err) console.log(err)
    else console.log(content)
})

// fs.unlink('test.txt', (err) => {
//     if (err) console.log(err)
//     else console.log("file delete")
// })

console.log(__dirname) // current directory
console.log(__filename) // current file path
// const joinPath = path.join(__dirname, 'src', 'index.html')
const joinPath = path.join(__dirname, 'src/index.html')
console.log('joinPath: ', joinPath);
console.log('joinPath: ', path.extname(joinPath)); // get extension name of file