//1.import json server file
const jsonServer = require("json-server")
//2.Create server
const REServer = jsonServer.create() //returns express server

//middleware is a function which  a ability to break the rquest response cycle
//5.middleware to parse json format
const middleware = jsonServer.defaults()

//7.setup path to store data
const router = jsonServer.router("db.json")

//6.use middleware
REServer.use(middleware)
REServer.use(router)

//3.Set port number for the server to host

const PORT = 2000 || process.env.PORT

//4.listen to the requeest from the frontend to resolve the request

REServer.listen(PORT,()=>{
    console.log(`Server running successfully at port number`,PORT);
    
})
