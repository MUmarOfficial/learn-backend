import express from "express";
import "dotenv/config";
import { blogPost } from "../fakeData/placeholder.js";
import connectDB from "./config/db-connection.js";

const app = express();
const port = 3000;

app.get("/", (req, resp) => {
  resp.send("Hello World!");
});

app.get("/blog", (req, resp) => {
  resp.json(blogPost);
});

app.get("/blog/:id", (req, resp) => {
  const { id } = req.params;

  const post = blogPost.find((post) => post.id === Number.parseInt(id));

  if (post) {
    resp.json(post);
  } else {
    resp.status(404).json({ message: "Blog post not found" });
  }
});

connectDB();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
