const User = require('../../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRE } = require('../../config/env');

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRE,
  });
};

const registerUser = async (userData) => {
  const { name, email, password } = userData;

  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error('User already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  if (user) {
    const defaultCategories = [
      { userId: user._id, name: 'Salary', type: 'income' },
      { userId: user._id, name: 'Investments', type: 'income' },
      { userId: user._id, name: 'Food', type: 'expense' },
      { userId: user._id, name: 'Transport', type: 'expense' },
      { userId: user._id, name: 'Rent', type: 'expense' },
      { userId: user._id, name: 'Entertainment', type: 'expense' }
    ];
    
    // Auto populate some categories
    const Category = require('../../models/Category');
    await Category.insertMany(defaultCategories);

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    };
  } else {
    throw new Error('Invalid user data');
  }
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.passwordHash))) {
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    };
  } else {
    throw new Error('Invalid email or password');
  }
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select('-passwordHash');
  if (user) {
    return user;
  } else {
    throw new Error('User not found');
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};
