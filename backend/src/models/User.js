import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  userName: { type: String, required: true },
  eMail: { type: String, required: true },
  password: { type: String, required: true },
  profile: { type: String },
});

export default mongoose.model("user", userSchema);
