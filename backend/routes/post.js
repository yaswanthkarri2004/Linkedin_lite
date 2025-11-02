import express from 'express';
import authmiddleware from '../middleware/authmiddleware.js';
import Post from '../models/Post.js';
import User from '../models/User.js';

const router = express.Router();

// Create a new post
router.post('/', authmiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const newPost = new Post({
      user: req.user.id,
      text: req.body.text,
    });

    const post = await newPost.save();
    const populated = await post.populate('user', ['name', 'email']);
    res.json(populated);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get all posts
router.get('/', authmiddleware, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1  });

    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;
