import http from 'http'

const server = http.createServer((req, res) => {
    const url = req.url
    if(url === '/'){
        res.end('This is home page')
    }else if (url === '/product'){
        res.end('this is product page')
    }else{
        res.end('Page not found');
    }
});


server.listen(8000, () => console.log('Server Up!'));