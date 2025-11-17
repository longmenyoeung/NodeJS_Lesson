// without the callback
import fs from 'fs'
console.log('start');

let data = fs.readFileSync('test.txt','utf-8', (err, res) =>{
    err? console.log(err) : console.log(res.toString());
});
setTimeout(() =>{
    console.log(data.toString());
}, 1200)

setTimeout(() =>{
    console.log('End');
}, 2000)