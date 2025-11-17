import http from 'http'

// create server
const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.writeHead(200, "Ok", {"Content-Type": "text.html"});
        res.end("<h1>Home</h1>");
    }else if(req.url === '/about'){
        res.writeHead(200, "Ok", {"Content-Type": "text.html"});
        res.end("<h1>About Page</h1>");
    }else if(req.url === '/contact'){
        res.writeHead(200, "Ok", {"Content-Type": "text.html"});
        res.end("<h1>Please Contact us!!</h1>")
    }else{
        res.writeHead(404, "Bad", {"Content-Type": "text.html"});
        res.end("<h1>Page not found :(</h1>")
    }
});

server.listen(4000, () => {
    console.log('Server Up!');
})