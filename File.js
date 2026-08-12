// There are 4 types of streams in Node.js

// Readable: Used to read data
// Writable: Used to write data
// Duplex: Can both read and write data
// Transform: Duplex stream that can modify data while reading/writing

const fs = require("fs");
const path = require("path");
const colors = require("colors");
const pipeline=require("pipeline")
const zlib = require("zlib")

const filePath = path.join(__dirname, "sample.txt");

const readStream = fs.createReadStream(filePath, "utf8");


readStream.on("data", (chunk) => {
    console.log("Chunk received:".blue);
    console.log(chunk);
});


readStream.on("error", (err) => {
    console.log("Error occurred".red);
    console.log(err);
});


readStream.on("end", () => {
    console.log("Program ended".green);
});


readStream.on("close", () => {
    console.log("Stream closed".yellow);
});

pipeline(

    fs.createReadStream(filePath,'utf-8'),
    zlib.createGzip(),
    fs.createWriteStream()


);