import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({

    text: String,

    createdAt: {
        type: Date,
        default: Date.now
    }
})

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    likes: {
        type: Number,
        default: 0
    },

    comments: [commentSchema]
}, {
    timestamps: true
})

export default mongoose.model("Post", postSchema)