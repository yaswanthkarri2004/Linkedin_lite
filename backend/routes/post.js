const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');

// Create a new post
router.post('/',auth,async(req,res)=>{
    try{
        const user = await User.findById(req.user.id).select('-password');
        const newPost = new Post({
            user:req.user.id,
            text:req.body.text,
        });
        const post = await newPost.save();
        // Populate user details
        const populate = await post.populate('user', ['name', 'email']);
        res.json(populate);
    }catch(err){
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


router.get('/',auth,async(req,res)=>{
    try{
        const posts = await Post.find().populate('user','name').sort({date:-1});
        res.json(posts);
    }catch(err){
        res.status(500).send('Server Error');
    }
});

module.exports = router;