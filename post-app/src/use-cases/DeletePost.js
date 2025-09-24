class DeletePost {
  constructor(postRepository, messagingService) {
    this.postRepository = postRepository;
    this.messagingService = messagingService;
  }

  async execute(id, userId, userRole) {
    // Find existing post
    const existingPost = await this.postRepository.findById(id);
    if (!existingPost) {
      throw new Error('Post not found');
    }

    // Check authorization (user can only delete their own posts, unless admin)
    if (userRole !== 'admin' && existingPost.authorId !== userId) {
      throw new Error('Unauthorized to delete this post');
    }

    // Delete post
    const deleted = await this.postRepository.delete(id);
    if (!deleted) {
      throw new Error('Failed to delete post');
    }

    // Publish post deletion event
    await this.messagingService.publishPostDeleted({
      postId: id,
      authorId: existingPost.authorId
    });

    return { message: 'Post deleted successfully' };
  }
}

module.exports = DeletePost;