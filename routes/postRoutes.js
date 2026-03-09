import express from "express";
import { addComment, createPost, deletePost, getPosts, likePost, updatePost } from "../controllers/postController.js";

const router = express.Router();

/* 
Create Post 
POST
/api/post
*/

router.post("/", createPost);

/*
calling all post for UI
GET
/api/post
*/

router.get("/", getPosts);

/* 
Updating Post
PUT
/api/post/:id
*/

router.put("/:id", updatePost);

/*
Deleting Post
Delete
/api/post/:id
*/

router.delete("/:id", deletePost);

/*
Like Posts
POST
/api/post/:id/like
*/

router.post("/:id/like", likePost);

/*
Adding Comment
POST
/api/post/:id/comment 
*/

router.post("/:id/comment", addComment);

export default router;