import UserModel from "../models/user-models.js";

export const registerUser = async (req, resp) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return resp.status(400).json({ message: "User already exist" });
    }

    const newUser = await UserModel.create({
      firstName,
      lastName,
      email,
      password,
    });
    resp.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
};

export const loginUser = async (req, resp) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email });

  try {
    if (!user) {
      return resp.status(401).json({ message: "Invalid credentials" });
    } else if (user.password === password) {
      resp.status(200).json({ message: "Login successfully", user: user });
    } else {
      return resp.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error login user", error: error.message });
  }
};

export const getAllUsers = async (req, resp) => {
  try {
    const users = await UserModel.find({});
    resp.status(200).json({
      message: "Users fetched successfully",
      users: users,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};

export const getUserById = async (req, resp) => {
  const { id } = req.params;
  try {
    const user = await UserModel.findById(id);

    if (!user) {
      return resp.status(404).json({ message: "User not found" });
    }

    resp.status(200).json({
      message: "User fetched successfully",
      user: user,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching user", error: error.message });
  }
};


