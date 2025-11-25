const http=require('http');
const userData=[{
    name:"Raheel",
    city:"SKP",
    email:"raheel@gmail.com"
},
{
    name:"Abdullah",
    city:"Gujranwala",
    email:"abdullah@gmail.com"
},
{
    name:"Ali",
    city:"pakpattan",
    email:"ali@gmail.com"
}
]

const server=http.createServer((req,res)=>{
res.writeHead(200,{"Content-Type":"application/json"})
res.write(JSON.stringify(userData));
res.end()
});
server.listen(5000)