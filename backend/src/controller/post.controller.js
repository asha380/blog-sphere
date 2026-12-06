let postModel = require('../model/blogModel')
let likeModel = require('../model/likeModel')
let commentModel = require('../model/commentModel')
let mongoose = require('mongoose')

exports.createPost = async (req, res) => {
    try {
        req.body.userId = req.user.id
        let post = await postModel.create(req.body)
        res.json({ message: "success", post: post })
    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}

exports.getPost = async (req, res) => {
    try {
        let userId = req.user ? req.user.id : null
        let userObjectId = userId ? new mongoose.Types.ObjectId(userId) : null

        let posts = await postModel.aggregate([
            {
                $lookup: {
                    from: "likes",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            {
                $lookup: {
                    from: "comments",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    createdAt: 1,
                    image: 1,
                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },
                    isLiked: {
                        $cond: {
                            if: {
                                $and: [
                                    { $ne: [userObjectId, null] },
                                    { $in: [userObjectId, "$likesData.userId"] }
                                ]
                            },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            { $sort: { createdAt: -1 } }
        ])

        res.json({ message: "success", posts: posts })
    } catch (e) {
        console.log('error :', e)
        res.status(500).json({ message: "server error" })
    }
}

exports.getUserPost = async (req, res) => {
    try {
        let userId = req.user.id
        let posts = await postModel.find({ userId: userId })
        res.json({ message: "success", posts: posts })
    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}

exports.getPostById = async (req, res) => {
    try {
        let postId = req.params.id
        let userId = req.user ? req.user.id : null
        let userObjectId = userId ? new mongoose.Types.ObjectId(userId) : null

        let [post] = await postModel.aggregate([
            {
                $match: {
                    _id: new mongoose.Types.ObjectId(postId)
                }
            },
            {
                $lookup: {
                    from: "likes",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            {
                $lookup: {
                    from: "comments",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    createdAt: 1,
                    image: 1,
                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },
                    isLiked: {
                        $cond: {
                            if: {
                                $and: [
                                    { $ne: [userObjectId, null] },
                                    { $in: [userObjectId, "$likesData.userId"] }
                                ]
                            },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            { $sort: { createdAt: -1 } }
        ])

        res.json({ message: "success", post })
    } catch (e) {
        console.log('error :', e)
        res.status(500).json({ message: "server error" })
    }
}

exports.searchPost = async (req, res) => {
    try {
        let { title, category } = req.body
        let userId = req.user ? req.user.id : null
        let userObjectId = userId ? new mongoose.Types.ObjectId(userId) : null

        const searchObj = {
            ...(title && { title: { $regex: title, $options: "i" } }),
            ...(category && { category: { $regex: category, $options: "i" } })
        }

        let post = await postModel.aggregate([
            { $match: searchObj },
            {
                $lookup: {
                    from: "likes",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            {
                $lookup: {
                    from: "comments",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    createdAt: 1,
                    image: 1,
                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },
                    isLiked: {
                        $cond: {
                            if: {
                                $and: [
                                    { $ne: [userObjectId, null] },
                                    { $in: [userObjectId, "$likesData.userId"] }
                                ]
                            },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            { $sort: { createdAt: -1 } }
        ])

        if (post) {
            return res.json({ message: "success", post })
        } else {
            res.json({ message: "not found" })
        }
    } catch (e) {
        console.log('error :', e)
        res.status(500).json({ message: "server error" })
    }
}

exports.updatePost = async (req, res) => {
    try {
        let postId = req.params.id
        let post = await postModel.findById(postId)
        if (!post) {
            return res.status(404).json({ message: "post not found" })
        }
        let updatepost = await postModel.findByIdAndUpdate(postId, req.body, { new: true })
        res.json({ message: "success", post: updatepost })
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "server error" })
    }
}

exports.deletePost = async (req, res) => {
    try {
        let postId = req.params.id
        let post = await postModel.findById(postId)
        if (!post) {
            return res.status(404).json({ message: "post not found" })
        } else {
            await postModel.deleteOne({ _id: postId })
            return res.json({ message: "success" })
        }
    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}