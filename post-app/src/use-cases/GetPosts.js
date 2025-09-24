class GetPosts {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  async execute(filters = {}) {
    return await this.postRepository.findAll(filters);
  }

  async executeById(id) {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new Error('Post not found');
    }
    return post;
  }
}

module.exports = GetPosts;