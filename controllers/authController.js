import NewUser from '../models/NewUser.js';
import { v4 as uuidv4 } from 'uuid';

export const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const existingUser = await NewUser.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    await NewUser.create({ name, email, password });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await NewUser.findOne({ email, password });

    if (!user) {
      return res
        .status(401)
        .json({ message: 'User not found. Please sign up.' });
    }

    res.status(200).json({
      message: 'Login successful',
      token: uuidv4()
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
