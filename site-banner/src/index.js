import express from 'express'
import Redis from 'ioredis'

const app=express();
app.use(express.json());

const redis=new Redis(process.env.REDIS_URL || 'redis://localhost:6379');//docker compose up se connect

//banner ki key?
const BANNER_KEY = "app:banner"

//redis.set key value ko set krne ke liye
app.post("/banner", async(req,res)=>{
    await redis.set(BANNER_KEY, req.body.message||"welcome to chai aur redis");
    res.json({success : true})
})

//key value pair ko get krna
app.get("/banner", async(req,res)=>{
    const message=await redis.get(BANNER_KEY)
    res.json({message})
})

//key value pair ka delte hona

app.delete("/banner",async(req,res)=>{
    await redis.del(BANNER_KEY)
    res.json({success : true})
})

//does key exist in db or not

app.get("/banner/exists",async(req,res)=>{
    const exists=await redis.exists(BANNER_KEY)
    res.json({exists: Boolean(exists)});
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})