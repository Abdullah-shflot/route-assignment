const { Op } = require('sequelize');
const { sequelize, User, Post, Comment } = require('../models');

exports.createPost = async (req, res) => {
    const newPost = new Post({ title: req.body.title, content: req.body.content, userId: req.body.userId });
    await newPost.save();
    res.json({ message: "Post created successfully." });
};

exports.deletePost = async (req, res) => {
    const post = await Post.findByPk(req.params.postId);
    if (!post) return res.json({ message: "Post not found." });
    
    if (post.userId !== Number(req.body.userId)) {
        return res.json({ message: "You are not authorized to delete this post." });
    }
    
    await post.destroy(); 
    res.json({ message: "Post deleted." });
};

exports.details = async (req, res) => {
    const posts = await Post.findAll({
        attributes: ['id', 'title'],
        include: [
            { model: User, attributes: ['id', 'name'] },
            { model: Comment, attributes: ['id', 'content'] }
        ]
    });
    res.json(posts);
};

exports.commentCount = async (req, res) => {
    const posts = await Post.findAll({
        attributes: ['id', 'title', [sequelize.fn('COUNT', sequelize.col('Comments.id')), 'commentCount']],
        include: [{ model: Comment, attributes: [] }],
        group: ['Post.id', 'Post.title']
    });
    res.json(posts);
};
