let router = require('express').Router()
let { createPost, getPost, getPostById, updatePost, deletePost, searchPost } = require('../controller/post.controller')
let { verifyToken } = require('../middleware/authMiddleware')

// Public routes (bina login ke blogs dekhne aur search karne ke liye)
router.get('/', getPost)
router.post('/search', searchPost)
router.get('/:id', getPostById)

// Protected routes (sirf logged-in user ke liye)
router.post('/', verifyToken, createPost)
router.get('/user', verifyToken, getPost)
router.put('/:id', verifyToken, updatePost)
router.delete('/:id', verifyToken, deletePost)

module.exports = router