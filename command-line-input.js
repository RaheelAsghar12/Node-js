const arg=process.argv;
const port=arg[2];
const http=require('http')
http.createServer((req,res)=>{
    res.write('testing input');
    res.end();
}).listen(port)

