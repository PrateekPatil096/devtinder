const express=require("express");
const userRouter=express.Router();
const{userAuth}=require("../middlewares/auth");
const connectionRequest=require("../modles/connectionRequest");
const user = require("../modles/user");
const { Connection } = require("mongoose");
const ConnectionRequest = require("../modles/connectionRequest");

userRouter.get("/user/requests/received",userAuth,async(req,res)=>{
    try{
        const loggedInUser=req.user;
        const connectionRequest=await ConnectionRequest.find({
            toUserId:loggedInUser._id,
            status:"interested",
        }).populate(
            "fromUserId",
            "firstName lastName photoURL age gender about skills"

        );
        res.json({message:"data fetched succesfully",
            data:connectionRequest
        });


    }catch(err){
        req.status(400).send("error"+err.message);
    }
});

module.exports=userRouter;