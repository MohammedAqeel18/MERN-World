import User from "../models/user.js";
import asyncHanler from "express-async-handler";
import generateToken from "../utils/generateToken.js";

const registerUser = asyncHanler(async(req,res)=>{
    const {name,email,password} = req.body;

    if(!name|| !email || !password){
        res.status(400);
        throw new Error("plase fill all fields");
    }
        const userExists = await User.findOne({email});

        if(userExists){
            res.status(400);
            throw new Error("User Already Exists");
        }

        const user = await User.create({
            name,
            email,
            password,
        });

        res.status(201).json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token:generateToken(user._id),
        });
    
});

const authUser = asyncHanler(async(req,res)=>{
    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(user&&(await user.matchPassword(password))){
        res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token:generateToken(user._id),
        });
    }else{
        res.status(401);
        throw new Error("Invaid Email or Password");
    }
});

const getUserProfile = asyncHanler(async(req,res)=>{
    res.json(req.user);
});


const getUsers = asyncHanler(async (req,res)=>{
    const users = await User.find({}).select("-password");
    res.json(users);
})
export {registerUser,authUser,getUserProfile, getUsers};