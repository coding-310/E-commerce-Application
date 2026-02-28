import Jwt from "jsonwebtoken";
import User from "../models/User.js";

export const checkAuth = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ message: "Athentication token required" });
    }
    const decode = Jwt.verify(token, process.env.secretKey);
    if (!decode) {
      return res.status(401).json({ message: "Athentication token invalid." });
    }
    const user = await User.findById(decode.userId).select("-password");
    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }
    req.user = user;
    return next();
  } catch (error) {
    console.log("checkAuth error", error);
    return res.status(500).json({ message: "Server error during checkAuth" });
  }
};
