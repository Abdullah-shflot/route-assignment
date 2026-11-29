const { Op } = require('sequelize');
const { sequelize, User, Post, Comment } = require('../models');

exports.createComments = async (req, res) => {
    await Comment.bulkCreate(req.body, { validate: true });
    res.json({ message: "comments created." });
};

exports.updateComment = async (req, res) => {
    const comment = await Comment.findByPk(req.params.commentId);
    if (!comment) return res.json({ message: "comment not found." });

    if (comment.userId !== Number(req.body.userId)) {
        return res.json({ message: "You are not authorized to update this comment." });
    }

    comment.content = req.body.content;
    await comment.save();
    res.json({ message: "Comment updated." });
};

exports.findOrCreate = async (req, res) => {
    const { postId, userId, content } = req.body;
    const [comment, created] = await Comment.findOrCreate({
        where: { postId, userId, content },
        defaults: { postId, userId, content }
    });
    res.json({ comment, created });
};

exports.search = async (req, res) => {
    const { count, rows } = await Comment.findAndCountAll({
        where: {
            content: { [Op.like]: `%${req.query.word}%` }
        }
    });
    if (count === 0) return res.json({ message: "no comments found." });
    res.json({ count, comments: rows });
};

exports.newest = async (req, res) => {
    const comments = await Comment.findAll({
        where: { postId: req.params.postId },
        order: [['createdAt', 'DESC'], ['id', 'DESC']],
        limit: 3
    });
    res.json(comments);
};

exports.details = async (req, res) => {
    const comment = await Comment.findByPk(req.params.id, {
        attributes: ['id', 'content'],
        include: [
            { model: User, attributes: ['name', 'email'] },
            { model: Post, attributes: ['title', 'content'] }
        ]
    });
    if (!comment) return res.json({ message: "no comment found" });
    res.json(comment);
};
