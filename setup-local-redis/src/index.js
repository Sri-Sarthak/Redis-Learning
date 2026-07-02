import express from 'express'
import Redis from 'ioredis'
import mongoose from 'mongoose'

const app = express()

//create a client to connect to redis server

const redis=new Redis(process.env.REDIS_URL || 'redis://localhost:6379');//docker compose up se connect

app.get('/redis', async(req,res)=>{
    const reply =await redis.ping();
    
    res.json({
        redis:reply
    })
})


app.get('/mongo', async(req,res)=>{

    const url=process.env.MONGO_URL || 'mongodb://localhost:27017/chai_aur_redis' //docker compose up se connect
    //ab connect karo database se
    if(mongoose.connection.readyState==0){
        await mongoose.connect(url);
    }

    res.json({
        mongo: "connected" , database: mongoose.connection.name
    })
})

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})