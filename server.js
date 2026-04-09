const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Import Models
const User = require("./models/userModel");
const Post = require("./models/postModel");
const Comment = require("./models/commentModel");

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ✅ Test Route
app.get("/", (req, res) => {
  res.send("Blog API Running...");
});


// ✅ CREATE USER
app.get("/create-user", async (req, res) => {
  const user = new User({
    name: "Aishwarya",
    email: "aish@gmail.com",
    password: "123456"
  });

  await user.save();
  res.send("User Created");
});


// ✅ CREATE POST
app.get("/create-post", async (req, res) => {
  const user = await User.findOne();

  const post = new Post({
    title: "My First Blog",
    content: "This is my first blog post",
    author: user._id,
    tags: ["node", "mongodb"]
  });

  await post.save();
  res.send("Post Created");
});


// ✅ CREATE COMMENT
app.get("/create-comment", async (req, res) => {
  const user = await User.findOne();
  const post = await Post.findOne();

  const comment = new Comment({
    text: "Nice post!",
    user: user._id,
    post: post._id
  });

  await comment.save();
  res.send("Comment Added");
});


// ✅ GET ALL POSTS WITH USER & COMMENTS
app.get("/posts", async (req, res) => {
  const posts = await Post.find()
    .populate("author")
    .lean();

  const comments = await Comment.find().populate("user");

  res.json({ posts, comments });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});