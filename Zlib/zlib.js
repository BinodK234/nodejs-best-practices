const fs = require('fs');
const zlib = require('zlib');

fs.createReadStream('input.txt').pipe(zlib.createGzip()).
pipe(fs.createWriteStream('input.txt.gz')).on('finish', () => {
    console.log('File successfully compressed');

    fs.createReadStream('input.txt.gz').pipe(zlib.createGunzip())
    .pipe(fs.createWriteStream('input_uncompressed.txt'))
    .on('finish', () => {
        console.log('File successfully decompressed');
    });
})
