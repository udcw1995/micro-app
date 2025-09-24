class Post {
  constructor(id, title, content, authorId, status = 'draft', createdAt = new Date(), updatedAt = new Date()) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.authorId = authorId;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  isValidTitle() {
    return this.title && this.title.trim().length > 0 && this.title.length <= 200;
  }

  isValidContent() {
    return this.content && this.content.trim().length > 0;
  }

  isValidStatus() {
    const validStatuses = ['draft', 'published', 'archived'];
    return validStatuses.includes(this.status);
  }

  validateForCreation() {
    const errors = [];
    
    if (!this.isValidTitle()) {
      errors.push('Title is required and must be less than 200 characters');
    }
    
    if (!this.isValidContent()) {
      errors.push('Content is required');
    }
    
    if (!this.isValidStatus()) {
      errors.push('Invalid status. Must be: draft, published, or archived');
    }
    
    if (!this.authorId) {
      errors.push('Author ID is required');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = Post;