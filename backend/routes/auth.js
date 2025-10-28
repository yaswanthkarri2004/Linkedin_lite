const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

//register route
router.post('/register', async (req, res) => {
    const{name,email,password}=req.body;
    try{
        let user = await User.findOne({email});
        if(user){
            return res.status(400).json({msg:'User already exists'});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        user = new User({name,email,password:hashedPassword});
        await user.save();
        const payload = {user:{id:user.id}};
        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn:'1h'});
        res.json({token,user:{id:user.id,name:user.name,email:user.email}});
    }catch(err){
        console.error(err.message);
        res.status(500).send('Server error');   
    }
});


//Login
router.post('/login',async (req,res)=>{
    const {email,password}=req.body;
    try{
        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({msg:'Invalid Credentials'});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({msg:'Invalid Credentials'});
        }
        const payload = {user:{id:user.id}};
        const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'1h'});
        res.json({token,user:{id:user.id,name:user.name,email:user.email}});
    }catch(err){
        res.status(500).send('Server error');
    }
})

module.exports = router;