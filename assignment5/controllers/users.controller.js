const { Op } = require('sequelize');
const { sequelize, User, Post, Comment } = require('../models');

exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.json({ message: "Email already exists." });
        }
        
        const newUser = User.build({ name, email, password, role });
        await newUser.save();
        res.json({ message: "User added successfully." });
    } catch (error) {
        res.json({ message: error.message });
    }
};

exports.createOrUpdate = async (req, res) => {
    try {
        let user = await User.findByPk(req.params.id);
        if (user) {
            const { name, email, password, role } = req.body;
            user.set({ name, email, password, role });
            await user.save({ validate: false }); 
        } else {
            user = User.build({ name: req.body.name, email: req.body.email, password: req.body.password, role: req.body.role, id: req.params.id });
            await user.save({ validate: false });
        }
        res.json({ message: "User created or updated successfully" });
    } catch (error) {
        res.json({ error: error.message });
    }
};

exports.byEmail = async (req, res) => {
    const user = await User.findOne({ where: { email: req.query.email } });
    if (!user) return res.json({ message: "no user found" });
    res.json({ user });
};

exports.byId = async (req, res) => {
    const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['role'] } 
    });
    if (!user) return res.json({ message: "no user found" });
    res.json(user);
};
