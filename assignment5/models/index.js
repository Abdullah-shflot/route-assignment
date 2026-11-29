const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

// 1. User Model
const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { 
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, 
        validate: { isEmail: true } 
    },
    password: { 
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(value) { 
                if (typeof value !== 'string' || value.length <= 6) {
                    throw new Error("Password must be greater than 6 characters.");
                }
            }
        }
    },
    role: { type: DataTypes.ENUM('user', 'admin'), defaultValue: 'user' }
}, {
    hooks: {
        beforeCreate: function checkNameLength(user) { 
            if (typeof user.name !== 'string' || user.name.length <= 2) {
                throw new Error("Name must be greater than 2 characters.");
            }
        }
    }
});

// 2. Post Model
class Post extends Model {}
Post.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING },
    content: { type: DataTypes.TEXT },
    userId: { type: DataTypes.INTEGER, allowNull: false }
}, { 
    sequelize, 
    modelName: 'Post',
    paranoid: true 
});

// 3. Comment Model
class Comment extends Model {}
Comment.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    content: { type: DataTypes.TEXT },
    postId: { type: DataTypes.INTEGER, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: 'Comment' });

// Define Relationships
User.hasMany(Post, { foreignKey: 'userId' });
Post.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });

Post.hasMany(Comment, { foreignKey: 'postId' });
Comment.belongsTo(Post, { foreignKey: 'postId' });

module.exports = { sequelize, User, Post, Comment };
