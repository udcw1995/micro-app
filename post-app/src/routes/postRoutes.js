const express = require('express');
const router = express.Router();

const PostRepository = require('../repositories/PostRepository');
const CreatePost = require('../use-cases/CreatePost');
const GetPosts = require('../use-cases/GetPosts');
const UpdatePost = require('../use-cases/UpdatePost');
const DeletePost = require('../use-cases/DeletePost');
const PostController = require('../controllers/PostController');
const RabbitMQService = require('../infrastructure/messaging/RabbitMQService');
const authMiddleware = require('../infrastructure/middleware/authMiddleware');

// Initialize dependencies
const postRepository = new PostRepository();
const messagingService = new RabbitMQService();
const createPost = new CreatePost(postRepository, messagingService);
const getPosts = new GetPosts(postRepository);
const updatePost = new UpdatePost(postRepository, messagingService);
const deletePost = new DeletePost(postRepository, messagingService);
const postController = new PostController(createPost, getPosts, updatePost, deletePost);

// Apply authentication middleware to all routes
router.use(authMiddleware);

// Routes
router.post('/', (req, res) => postController.create(req, res));
router.get('/', (req, res) => postController.getAll(req, res));
router.get('/:id', (req, res) => postController.getById(req, res));
router.put('/:id', (req, res) => postController.update(req, res));
router.delete('/:id', (req, res) => postController.delete(req, res));

module.exports = router;