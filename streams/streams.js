const fs = require('fs');
const stream = fs.createReadStream('bigFile.txt', {encoding: 'utf8'});

stream.on('open', () => {
    console.log('Stream opened, starting to read....');
    
})

stream.on('data', chunk => {
    console.log('Received chunk of size', chunk.length);
    
})

stream.on('end' ,() => {
    console.log('Finished reading the file');
})

stream.on('error', err => {
    console.error('Error reading the file', err);
})