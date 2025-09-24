const Post = require('../entities/Post');

class CreatePost {
  constructor(postRepository, messagingService) {
    this.postRepository = postRepository;
    this.messagingService = messagingService;
  }

  async execute(postData, authorId) {
    const post = new Post(null, postData.title, postData.content, authorId, postData.status);
    
    // Validate post data
    const validation = post.validateForCreation();
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
    }

    // Create post
    const createdPost = await this.postRepository.create(post);

    // Publish post creation event
    await this.messagingService.publishPostCreated({
      postId: createdPost.id,
      title: createdPost.title,
      authorId: createdPost.authorId,
      status: createdPost.status
    });

    return createdPost;
  }
}

module.exports = CreatePost;