import User from "../../models/user/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const signUp = async (req, res) => {
  const { userName, email, password } = req.body;
  console.log("req.body", req.body);
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User Already Exist" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const result = await User.create({
      userName,
      email,
      password: hashPassword,
    });

    const token = jwt.sign(
      { email: result.email, id: result._id },
      process.env.SECRET
    );
    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const signIn = async (req, res) => {
  const { email, password } = req.body;
  console.log("req.body apple", req.body);
  try {
    const userExist = await User.findOne({ email }).select("+password");
    console.log("user exist", userExist);
    if (!userExist) {
      return res.status(404).json({ message: "User does't Exist" });
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      userExist.password
    );
    console.log("first", isPasswordCorrect);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { email: userExist.email, id: userExist._id },
      process.env.SECRET
    );
    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getUserById = async (req, res) => {
  const userId = req.userId;
  try {
    const user = await User.findById(userId);
    console.log("user", user);
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Somwthing went wrong" });
  }
};

export const updateUserDetails = async (req, res) => {
  const { userId, userName } = req.body;
  try {
    const userExist = await User.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: "User doesn't exist" });
    }
    const response = await User.findByIdAndUpdate(
      userId,
      {
        userName,
      },
      { new: true }
    );
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateUserProfilePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  try {
    const userExist = await User.findById(req.userId).select("+password");
    if (!userExist) {
      return res.status(404).json({ message: "User doesn't exist" });
    }
    const isOldPasswordCorrect = await bcrypt.compare(
      oldPassword,
      userExist.password
    );
    if (!isOldPasswordCorrect) {
      return res.status(400).json({ message: "Invalid currect password" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(newPassword, salt);
    await User.findByIdAndUpdate(
      req.userId,
      {
        password: hashPassword,
      },
      { new: true }
    );
    return res.status(200).json({ message: "Password has been updated" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
