const bcrypt = require('bcryptjs');
const { supabase, supabaseAdmin } = require('../utils/supabase');

// Register new user
const register = async (req, res, next) => {
  try {
    const { name, email, password, role = 'student' } = req.body;

    // Check if user already exists
    const { data: existingUser, error: checkError } = await supabaseAdmin
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (checkError) {
      throw checkError;
    }
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const { data: userData, error: userError } = await supabaseAdmin
      .from('users')
      .insert([{
        name,
        email,
        password_hash,
        role
      }])
      .select()
      .single();

    if (userError) {
      throw userError;
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          role: userData.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data: userData, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (userError || !userData) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    let passwordValid = false;
    if (userData.password_hash) {
      passwordValid = await bcrypt.compare(password, userData.password_hash);
    } else {
      // Legacy: users created before password_hash existed
      passwordValid = password === 'password123';
    }

    if (!passwordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const sessionToken = Buffer.from(`${userData.id}:${Date.now()}`).toString('base64');

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          role: userData.role
        },
        session: {
          access_token: sessionToken,
          refresh_token: 'test_refresh_token',
          expires_at: Date.now() + 3600000
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Logout user (we use our own tokens, not Supabase Auth)
const logout = async (req, res, next) => {
  try {
    res.json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    next(error);
  }
};

// Get current user profile
const getProfile = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  getProfile
};