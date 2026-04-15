import BlogModel from "../models/blog-model.js";

export const createBlog = async (req, resp) => {
  const { title, content, author, category, tags, imageUrl, isFeatured } =
    req.body;
  try {
    const newBlog = await BlogModel.create({
      title,
      content,
      author,
      category,
      tags,
      imageUrl,
      isFeatured,
    });
    resp.status(201).json({
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error creating blog", error: error.message });
  }
};

export const getAllBlogs = async (req, resp) => {
  try {
    const blogs = await BlogModel.find({})
      .populate("author", "firstName lastName")
      .populate("category", "name");
    resp.status(200).json({
      message: "Blogs fetched successfully",
      blogs: blogs,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching blogs", error: error.message });
  }
};

export const getBlogById = async (req, resp) => {
  const { id } = req.params;
  try {
    const blog = await BlogModel.findById(id)
      .populate("author", "firstName lastName")
      .populate("category", "name");

    if (!blog) {
      return resp.status(404).json({ message: "Blog not found" });
    }

    // Increment view count
    blog.viewCount++;
    await blog.save();

    resp.status(200).json({
      message: "Blog fetched successfully",
      blog: blog,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching blog", error: error.message });
  }
};

export const updateBlog = async (req, resp) => {
  const { id } = req.params;
  const { title, content, category, tags, imageUrl, isFeatured, isActive } =
    req.body;
  try {
    const updatedBlog = await BlogModel.findByIdAndUpdate(
      id,
      {
        title,
        content,
        category,
        tags,
        imageUrl,
        isFeatured,
        isActive,
        updatedAt: Date.now(),
      },
      { new: true }
    );

    if (!updatedBlog) {
      return resp.status(404).json({ message: "Blog not found" });
    }

    resp.status(200).json({
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error updating blog", error: error.message });
  }
};

export const deleteBlog = async (req, resp) => {
  const { id } = req.params;
  try {
    const deletedBlog = await BlogModel.findByIdAndDelete(id);

    if (!deletedBlog) {
      return resp.status(404).json({ message: "Blog not found" });
    }

    resp.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error deleting blog", error: error.message });
  }
};
