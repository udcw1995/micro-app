class PostController {
  constructor(createPost, getPosts, updatePost, deletePost) {
    this.createPost = createPost;
    this.getPosts = getPosts;
    this.updatePost = updatePost;
    this.deletePost = deletePost;
  }

  async create(req, res) {
    try {
      const { title, content, status } = req.body;
      const authorId = req.user.userId;
      
      if (!title || !content) {
        return res.status(400).json({
          success: false,
          message: 'Title and content are required'
        });
      }

      const post = await this.createPost.execute({ title, content, status }, authorId);
      
      res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: post
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAll(req, res) {
    try {
      const { authorId, status, limit, offset } = req.query;
      
      const filters = {};
      if (authorId) filters.authorId = parseInt(authorId);
      if (status) filters.status = status;
      if (limit) filters.limit = parseInt(limit);
      if (offset) filters.offset = parseInt(offset);

      const posts = await this.getPosts.execute(filters);
      
      res.json({
        success: true,
        message: 'Posts retrieved successfully',
        data: posts
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      
      const post = await this.getPosts.executeById(parseInt(id));
      
      res.json({
        success: true,
        message: 'Post retrieved successfully',
        data: post
      });
    } catch (error) {
      const statusCode = error.message === 'Post not found' ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, content, status } = req.body;
      const userId = req.user.userId;
      const userRole = req.user.role;

      const post = await this.updatePost.execute(
        parseInt(id), 
        { title, content, status }, 
        userId, 
        userRole
      );
      
      res.json({
        success: true,
        message: 'Post updated successfully',
        data: post
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Unauthorized') ? 403 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const userRole = req.user.role;

      const result = await this.deletePost.execute(parseInt(id), userId, userRole);
      
      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Unauthorized') ? 403 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = PostController;