// http module
// require - import module



const http = require('node:http');
http.createServer((request,response)=>{
    response.writeHead(200,{'Content-type': 'text/html'});
    response.write("First Node Application");
    response.write("<p>Hello</p>");
    response.end("\n");

}).listen(9000);
console.log("Successfull.....")

console.log("Response Sent")
console.log("server is runing")