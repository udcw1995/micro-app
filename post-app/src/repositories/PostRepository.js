const PostModel = require('../infrastructure/database/models/PostModel');
const Post = require('../entities/Post');

class PostRepository {
  async create(post) {
    try {
      const postModel = await PostModel.create({
        title: post.title,
        content: post.content,
        authorId: post.authorId,
        status: post.status
      });
      
      return new Post(
        postModel.id,
        postModel.title,
        postModel.content,
        postModel.authorId,
        postModel.status,
        postModel.createdAt,
        postModel.updatedAt
      );
    } catch (error) {
      throw new Error(`Failed to create post: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const postModel = await PostModel.findByPk(id);
      
      if (!postModel) {
        return null;
      }
      
      return new Post(
        postModel.id,
        postModel.title,
        postModel.content,
        postModel.authorId,
        postModel.status,
        postModel.createdAt,
        postModel.updatedAt
      );
    } catch (error) {
      throw new Error(`Failed to find post: ${error.message}`);
    }
  }

  async findAll(filters = {}) {
    try {
      const where = {};
      
      if (filters.authorId) {
        where.authorId = filters.authorId;
      }
      
      if (filters.status) {
        where.status = filters.status;
      }
      
      const postModels = await PostModel.findAll({
        where,
        order: [['createdAt', 'DESC']],
        limit: filters.limit || 50,
        offset: filters.offset || 0
      });
      
      return postModels.map(postModel => new Post(
        postModel.id,
        postModel.title,
        postModel.content,
        postModel.authorId,
        postModel.status,
        postModel.createdAt,
        postModel.updatedAt
      ));
    } catch (error) {
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }
  }

  async update(id, postData) {
    try {
      const [updatedRowsCount] = await PostModel.update(postData, {
        where: { id }
      });
      
      if (updatedRowsCount === 0) {
        return null;
      }
      
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Failed to update post: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const deletedRowsCount = await PostModel.destroy({
        where: { id }
      });
      
      return deletedRowsCount > 0;
    } catch (error) {
      throw new Error(`Failed to delete post: ${error.message}`);
    }
  }
}

module.exports = PostRepository;