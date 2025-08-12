 const http=require("http");
 const fs=require("fs");
const url=require("url");
const express= require("express");

const app = express();

app.get("/",(req,res)=>{
  return res.send("hello from home page");
})

app.get("/about",(req,res)=>{
  return res.send("hello from About page"+"hey"+req.query.name+'you are'+req.query.age);
})

app.listen(8000,()=>console.log("Server Started"));

//const myServer=http.createServer((req,res)=>
function myHandler(req,res){
   
   if(req.url==="/favicon.ico") return res.end();
   
     const log=`${Date.now()}: ${req.method} ${req.url} New Req Recieved\n`;
    const myUrl = url.parse(req.url,true); 
   // console.log(myUrl);
    
    fs.appendFile('log.txt',log,(err,data)=>{
         res.end("Hello From Server");
    })
    switch(myUrl.pathname){
        case'/':
        if(req.method==="GET") res.end("home page");
        break
        case '/about':
          const username=myUrl.query.myname
          res.end(`hi,${username}`);
        
        break
        case "/search":
          const search = myUrl.query.search_query;
          res.end("here are your results for"+search);
      
      case "/signup":
          if(req.method==="GET") res.end("this is a signup form")
               else if(req.method==="POST")
               {
               //db connected
               res.end("Success");
          }

      
      
      
          default:
             res.end("404");

    }
   // console.log("New Req Resieved");
   
    
 };
 const myServer = http.createServer(app);
 myServer.listen(8000,()=>console.log("server started"));
 