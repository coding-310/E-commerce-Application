import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { tokenGen } from "../lib/tokenGeneration.js";
import cloudinary from "../lib/cloudinary.js";

export const signUp = async (req, res) => {
  const { userName, eMail, password } = req.body;
  try {
    if (!userName || !eMail || !password) {
      return res.status(400).json({ message: "all fields are required." });
    }
    const userExist = await User.findOne({ eMail });
    if (userExist) {
      return res.status(400).json({ message: "user already exist." });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be atleast 6 characters." });
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      userName,
      eMail,
      password: hashpassword,
    });
    await newUser.save();
    if (newUser) {
      tokenGen(newUser._id, res);
      return res.status(201).json(newUser);
    }
    return res.status(500).json({ message: "Unable create new user." });
  } catch (error) {
    console.log("SignUp error", error);
    return res.status(500).json({ message: "Server error during signup." });
  }
};

export const signIn = async (req, res) => {
  try {
    const { eMail, password } = req.body;

    const user = await User.findOne({ eMail });

    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    const checkPassword = await bcrypt.compare(password, user.password);

    if (!checkPassword) {
      return res.status(401).json({ message: "incorrect password." });
    }
    tokenGen(user._id, res);
    return res.status(200).json(user);
  } catch (error) {
    console.log("SignIn error", error);
    return res.status(500).json({ message: "server error during Sign In" });
  }
};

export const signOut = (req, res) => {
  res.clearCookie("jwt");
  return res.status(200).json({ message: "logout successfully." });
};

export const updateProfile = async (req, res) => {
  const { profile } = req.body;
  console.log(profile);
  const userId = req.user._id;

  try {
    if (!profile) {
      return res.status(400).json({ message: "profilePic required." });
    }
    const uploadImage = await cloudinary.uploader.upload(profile);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profile: uploadImage.secure_url },
      { new: true },
    );

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.log("error while updating profile", error);
    res.status(500).json({ message: "server error while updating profile" });
  }
};

export const checkUserAuth = async (req, res) => {
  return res.status(200).json(req.user);
};
