const amqp = require('amqplib');

class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    try {
      this.connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
      this.channel = await this.connection.createChannel();
      
      // Declare exchanges
      await this.channel.assertExchange('post_events', 'topic', { durable: true });
      
      console.log('Connected to RabbitMQ');
    } catch (error) {
      console.error('Failed to connect to RabbitMQ:', error);
      throw error;
    }
  }

  async publishPostCreated(postData) {
    if (!this.channel) {
      throw new Error('RabbitMQ not connected');
    }

    const message = JSON.stringify({
      event: 'post_created',
      data: postData,
      timestamp: new Date().toISOString()
    });

    await this.channel.publish('post_events', 'post.created', Buffer.from(message));
  }

  async publishPostUpdated(postData) {
    if (!this.channel) {
      throw new Error('RabbitMQ not connected');
    }

    const message = JSON.stringify({
      event: 'post_updated',
      data: postData,
      timestamp: new Date().toISOString()
    });

    await this.channel.publish('post_events', 'post.updated', Buffer.from(message));
  }

  async publishPostDeleted(postData) {
    if (!this.channel) {
      throw new Error('RabbitMQ not connected');
    }

    const message = JSON.stringify({
      event: 'post_deleted',
      data: postData,
      timestamp: new Date().toISOString()
    });

    await this.channel.publish('post_events', 'post.deleted', Buffer.from(message));
  }

  async close() {
    if (this.connection) {
      await this.connection.close();
    }
  }
}

module.exports = RabbitMQService;