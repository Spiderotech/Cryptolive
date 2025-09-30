import express from  'express'
import http from "http";
import expressConfig from "./webserver/express.js";
import serverConfig from "./webserver/server.js";
import routes from './webserver/routes/index.js';
import config from './config/config.js';
import rateLimit from 'express-rate-limit';
import connectDB from "./Database/Connection/connection.js";

const app=express()
const server=http.createServer(app)


connectDB(config)

expressConfig(app);
const limiter = rateLimit({
    windowMs: 60 * 1000, 
    max: 10, 
  });
  app.use(limiter);
serverConfig(app);
routes(app,express)



app.all('*',(req,res,next)=>{
    next(new Error('not found'))
})

serverConfig(server,config).startServer() 