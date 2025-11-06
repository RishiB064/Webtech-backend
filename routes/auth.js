import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js'; 

const router = Router(); 


router.post('/register', async (req, res) => {
  try {
   
    const { username, email, password } = req.body;

    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use.' });
    }

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  Create the new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword, 
    });

    // 5. Save user to database
    const savedUser = await newUser.save();

    // 6. Send a success response
    res.status(201).json(savedUser);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;