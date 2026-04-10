import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { sendOTPEmail, sendVerificationSuccessEmail } from '../utils/emailService.js';

// Generate JWT Token
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Register User - Generate OTP and send email
export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, role } = req.body;

    // Validate input
    if (!firstName || !lastName || !email || !password || !phone) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isEmailVerified) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Delete unverified user with same email if exists
    if (existingUser && !existingUser.isEmailVerified) {
      await User.deleteOne({ _id: existingUser._id });
    }

    // Generate OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Create new user with OTP
    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      phone,
      role: role || 'customer',
      isEmailVerified: false,
      otp,
      otpExpiry
    });

    await newUser.save();

    // Try to send OTP email, but don't fail registration if email fails
    try {
      await sendOTPEmail(email, otp, firstName);
    } catch (emailError) {
      console.warn('Email sending failed, but continuing registration:', emailError.message);
      // In development, show OTP in response for testing
      if (process.env.NODE_ENV === 'development') {
        return res.status(201).json({
          message: 'Registration successful. Email service unavailable. Use OTP for testing:',
          email,
          testOTP: otp,
          userId: newUser._id,
          requiresVerification: true
        });
      }
    }

    res.status(201).json({
      message: 'Registration successful. OTP sent to your email. Please verify within 10 minutes.',
      email,
      userId: newUser._id,
      requiresVerification: true
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify Email with OTP
export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }

    const user = await User.findOne({ email }).select('+otp +otpExpiry');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({ error: 'Email already verified' });
    }

    // Check if OTP is expired
    if (new Date() > user.otpExpiry) {
      return res.status(400).json({ error: 'OTP has expired. Please request a new one.' });
    }

    // Check if OTP matches
    if (user.otp !== otp) {
      return res.status(401).json({ error: 'Invalid OTP' });
    }

    // Mark email as verified
    user.isEmailVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    // Try to send success email (don't fail if it doesn't work)
    try {
      await sendVerificationSuccessEmail(email, user.firstName);
    } catch (emailError) {
      console.warn('Verification success email failed, continuing:', emailError.message);
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    res.json({
      message: 'Email verified successfully',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isEmailVerified: true
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Resend OTP
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const user = await User.findOne({ email }).select('+otp +otpExpiry');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({ error: 'Email is already verified' });
    }

    // Generate new OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    // Send OTP email
    await sendOTPEmail(email, otp, user.firstName);

    res.json({
      message: 'OTP sent successfully. Please verify within 10 minutes.',
      email
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Login User
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if email is verified
    if (!user.isEmailVerified) {
      return res.status(403).json({ error: 'Please verify your email first. OTP has been sent to your email.' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(403).json({ error: 'User account is disabled' });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Current User
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address,
        profileImage: user.profileImage
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Logout (Token invalidation handled on client side)
export const logout = (req, res) => {
  res.json({ message: 'Logged out successfully' });
};
