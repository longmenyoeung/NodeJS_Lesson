import http from 'http'

const server = http.createServer((req, res) =>{
    if(req.url === '/'){
        res.writeHead(200, 'OK', {"Content-type": "text/html"});
        res.end('<h1>HOME PAGE</h1>')
    }else if(req.url === '/about'){
        res.writeHead(200, 'OK', {'Content-type': 'text/html'});
        res.end("<h1>ABOUT US</h1>");
    }else if(req.url === '/contact'){
        res.writeHead(200, 'OK', {"Content-Type": 'text/html'});
        res.end("<h1>CONTACT PAGE</h1>")
    }else{
        res.writeHead(404, "BAD", {'Content-type': 'text/html'})
        res.end("<h2>PAGE NOT FOUND ::((((</h2>")
    }
})


// link
server.listen(8000, () => {
    console.log('Sever Up!')
})