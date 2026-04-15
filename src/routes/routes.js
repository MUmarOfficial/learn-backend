import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  loginUser,
  registerUser,
} from "../controllers/user-controller.js";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
} from "../controllers/category-controller.js";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
} from "../controllers/blog-controller.js";

const router = Router();

// User routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

// User category
router.post("/category", createCategory);
router.get("/categories", getAllCategories);
router.get("/category/:id", getCategoryById);

// Blog routes
router.post("/blog", createBlog);
router.get("/blogs", getAllBlogs);
router.get("/blog/:id", getBlogById);
router.put("/blog/:id", updateBlog);
router.delete("/blog/:id", deleteBlog);

router.get("/health", (req, resp) => {
  resp.status(200).json({ message: "Server is running", status: "ok" });
});

export default router;
