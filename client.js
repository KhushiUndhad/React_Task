// client side

const net = require('net');
const Client = net.connect({port:3000}, ()=>{
    console.log("Client IS Connected");
});

Client.on('data',(data)=>{
    console.log("Received",data.toString());
});

Client.on('end', ()=>{
    console.log("Server Is Disconnected");
});

Client.on('err', (err)=>{
    console.log("Error",err);
});