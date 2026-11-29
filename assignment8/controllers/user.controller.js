const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const Note = require('../models/note.model');

// A1. Signup.
exports.signup = async (req, res) => {
    const { name, email, age } = req.body;
    const password = req.body.password ?? req.body.Password;
    const phone = req.body.phone ?? req.body.Phone;
    if (typeof email !== 'string' || typeof password !== 'string' || !password.trim()) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
        return res.status(409).json({ message: 'Email already exists.' });
    }
    const user = await User.create({ name, email: normalizedEmail, password: await bcrypt.hash(password, 10), phone, age });
    res.status(201).json({ message: 'User added successfully.', userId: user._id });
};
// A2. Login.
exports.login = async (req, res) => {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ message: 'Login successful', userId: user._id });
};
// A3. Update information except password.
exports.updateUser = async (req, res) => {
    const user = req.currentUser;
    if (req.params.id !== user.id) return res.status(403).json({ message: 'You are not the owner' });
    if ('password' in req.body || 'Password' in req.body) {
        return res.status(400).json({ message: 'Password cannot be updated here.' });
    }
    if (req.body.email !== undefined) {
        if (typeof req.body.email !== 'string') return res.status(400).json({ message: 'Invalid email' });
        const email = req.body.email.trim().toLowerCase();
        if (await User.findOne({ email, _id: { $ne: user._id } })) {
            return res.status(409).json({ message: 'Email already exists' });
        }
        user.email = email;
    }
    for (const key of ['name', 'phone', 'age']) {
        if (req.body[key] !== undefined) user[key] = req.body[key];
    }
    await user.save();
    res.json({ message: 'User updated', user });
};
// A4. Delete user and their notes.
exports.deleteUser = async (req, res) => {
    await Note.deleteMany({ userId: req.currentUser._id });
    await req.currentUser.deleteOne();
    res.json({ message: 'User deleted' });
};
// A5. Get current user.
exports.getUser = async (req, res) => res.json(req.currentUser);
