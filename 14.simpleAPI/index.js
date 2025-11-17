import http from 'http'
import fs from 'fs'

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        res.writeHead(200, 'ok', { 'Content-type': 'text/html' });
        fs.readFile('./public/home.html', (error, data) => {
            if (error) throw error
            res.end(data)
        });
    } else if (url === '/about') {
        res.writeHead(200, 'OK', { 'Content-Type': 'text/html' });
        fs.readFile('./public/about.html', (error, data) => {
            if (error) throw error
            res.end(data)
        })
    } else if (url === '/contact') {
        res.writeHead(200, 'OK', { 'Content-Type': 'text/html' });
        fs.readFile('./public/contact.html', (error, data) => {
            if (error) throw error
            res.end(data);
        });
    } else if (url === '/user') {
        fs.readFile('./data/users.json', 'utf-8', (error, data) => {
            if (error) throw error;
            const userData = JSON.parse(data);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(userData));
        })
    }else if(url === '/product'){
        fs.readFile('./data/products.json', 'utf-8', (error, data) => {
            if(error) throw error
            const productData = JSON.parse(data)
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(productData));
        });
    }else if(url === '/category'){
        fs.readFile('./data/category.json', 'utf-8', (error, data) => {
            if(error) throw error;
            const categoryData = JSON.parse(data);
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(categoryData));
        });
    }else{
        res.writeHead(404, 'BAD', {'Content-Type': 'text/html'});
        res.end('<h1>Page not found :(</h1>');
    }
});

// url port
server.listen(4000, () => {
    console.log(`Server running`);
})
