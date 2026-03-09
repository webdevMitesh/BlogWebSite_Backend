import Post from "../models/Post.js";

/* 
Create Post 
POST
/api/posts
*/
export const createPost = async (req, res) => {
  try {

    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content
    });

    res.status(201).json(post);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


/*
Get Posts with Pagination
GET
/api/posts
*/
export const getPosts = async (req, res) => {

  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await Post.countDocuments();

    res.json({
      totalPosts,
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit),
      posts
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


/* 
Update Post
PUT
/api/posts/:id
*/
export const updatePost = async (req, res) => {

  try {

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


/*
Delete Post
DELETE
/api/posts/:id
*/
export const deletePost = async (req, res) => {

  try {

    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json({
      message: "Post deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


/*
Like Post
POST
/api/posts/:id/like
*/
export const likePost = async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    post.likes += 1;

    await post.save();

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


/*
Add Comment
POST
/api/posts/:id/comment
*/
export const addComment = async (req, res) => {

  try {

    const { text } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    post.comments.push({ text });

    await post.save();

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};