const Post = require('../entities/Post');

class UpdatePost {
  constructor(postRepository, messagingService) {
    this.postRepository = postRepository;
    this.messagingService = messagingService;
  }

  async execute(id, postData, userId, userRole) {
    // Find existing post
    const existingPost = await this.postRepository.findById(id);
    if (!existingPost) {
      throw new Error('Post not found');
    }

    // Check authorization (user can only update their own posts, unless admin)
    if (userRole !== 'admin' && existingPost.authorId !== userId) {
      throw new Error('Unauthorized to update this post');
    }

    // Create updated post entity for validation
    const updatedPost = new Post(
      id,
      postData.title || existingPost.title,
      postData.content || existingPost.content,
      existingPost.authorId,
      postData.status || existingPost.status
    );

    // Validate updated post
    const validation = updatedPost.validateForCreation();
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
    }

    // Update post
    const result = await this.postRepository.update(id, {
      title: updatedPost.title,
      content: updatedPost.content,
      status: updatedPost.status
    });

    // Publish post update event
    await this.messagingService.publishPostUpdated({
      postId: result.id,
      title: result.title,
      authorId: result.authorId,
      status: result.status
    });

    return result;
  }
}

module.exports = UpdatePost;