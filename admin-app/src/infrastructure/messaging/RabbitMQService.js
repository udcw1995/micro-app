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
      await this.channel.assertExchange('user_events', 'topic', { durable: true });
      
      console.log('Connected to RabbitMQ');
    } catch (error) {
      console.error('Failed to connect to RabbitMQ:', error);
      throw error;
    }
  }

  async publishUserCreated(userData) {
    if (!this.channel) {
      throw new Error('RabbitMQ not connected');
    }

    const message = JSON.stringify({
      event: 'user_created',
      data: userData,
      timestamp: new Date().toISOString()
    });

    await this.channel.publish('user_events', 'user.created', Buffer.from(message));
  }

  async close() {
    if (this.connection) {
      await this.connection.close();
    }
  }
}

module.exports = RabbitMQService;