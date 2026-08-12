const { Socket } = require('dgram');
const { createServer } = require('http');
const net = require('net');
const Server = net.createServer((Socket)=>{
    console.log("Client Connecteed"); 
    Socket.write("Net Mpodule Example");
    Socket.pipe(Socket);
});

Server.on('end',()=>{
    console.log("Client Disconneted");
});
Server.listen(3000,()=>{
    console.log("Server Is Listening");
});