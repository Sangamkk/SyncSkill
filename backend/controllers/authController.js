const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      confirmPassword,
      role
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword ||
      !role
    ) {
      return res.status(400).json({
        message: "All fields required"
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match"
      });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });
    console.log("USER SAVED:");
    console.log(user);
    res.status(201).json({
      message: "User Registered Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    console.log("Login Email:", email);

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (user) {

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      console.log("Password Match:", isMatch);

      if (isMatch) {

        res.json({
          token: generateToken(user._id),

          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        });

      } else {

        res.status(401).json({
          message: "Invalid Credentials"
        });

      }

    } else {

      res.status(401).json({
        message: "User Not Found"
      });

    }

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  registerUser,
  loginUser
};