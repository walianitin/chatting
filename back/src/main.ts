import express from "express";
import websocket from "ws"
 
const app = express();

app.get("", (req: any, res: any) => {
    res.json({ message: "hello world" })
})

import { Request, Response } from "express";
let RoomGenerated:number[]=[];

app.get("/getRoom", (req: Request, res: Response) => {
    const roomId = Math.random() * 10000;
    console.log(roomId);
    try{
        RoomGenerated.push(roomId);
        return res.json({ roomId: roomId });
    }catch(err){
        return err
    }
});

app.post("joinRoom",(req:Request,res:Response)=>{
    const roomId=req.body;
    console.log("Room id received from the client"+roomId);
    if(!RoomGenerated.find(roomId)){
        return res.json({message:"room not found"})
    }
    


})


app.listen(3000,()=>{
    console.log("server started")
})