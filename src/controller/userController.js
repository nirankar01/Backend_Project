const userModel = require("../models/userModel")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs');
require('dotenv').config();


const userCreate = async(req,res)=>{
    const {name,email,password} = req.body;
    const userExist = await userModel.findOne({email});
    if(userExist){
        return res.status(422).json({
            sucess:false,
            message:"user already registered"
        });
    }
    const newUser = await userModel.create({name,email,password});
    const token = jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,{expiresIn:'7d'})
    res.cookie("token",token)
    res.status(201).json({
        sucess:true,
        message:"User Register Successfully !",
        user:{
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
        },
        token:token
    })
}
const loginUser = async(req,res)=>{
    const {email,password}= req.body;
    const user = userModel.findOne({email});
    if(!user){
        return res.status(401).json({
            sucess:false,
            message:"user not found at this email"
        })
    }
    const valid = await bcrypt.compare(password,user.password);
    if(!valid){
          return res.status(401).json({
            sucess:false,
            message:"user credential not corrected"
        })
    }
    const token = jwt.sign({userId:user.id},process.env.JWT_SECRET_KEY,{expireIn:'7d'});
    res.cookie = token;
      return res.status(401).json({
            sucess:true,
            message:"user login successfully",
             user:{
            id:user._id,
            name:user.name,
            email:user.email,
        },
        token:token
        })

}

module.exports = {userCreate,loginUser};