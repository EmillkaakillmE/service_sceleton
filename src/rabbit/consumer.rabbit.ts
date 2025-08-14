import client, { Connection, Channel } from 'amqplib';
import {consumerConfig, publisherConfig, QueueConfig, rmqConfig} from '../config';
import { ConsumeMessage } from 'amqplib/properties';

class RabbitMQConnection {
  connection!: Connection;
  channel!: Channel;
  private connected!: Boolean;

  async connect() {
    if (this.connected && this.channel) return;
    try {
      console.log(`⌛️ Connecting to Rabbit-MQ Server`);

      this.connection = await client.connect(
        `amqp://${rmqConfig.rmqUser}:${rmqConfig.rmqPass}@${rmqConfig.rmqHost}:${rmqConfig.rmqPort}`
      );

      console.log(`✅ Rabbit MQ Connection is ready`);

      this.channel = await this.connection.createChannel();

      console.log(`🛸 Created RabbitMQ Channel successfully`);

      this.connected = true;
    } catch (error) {
      console.error(error);
      console.error(`Not connected to MQ Server`);
    }
  }

  async publish (message: Record<string, any>, routingKey: string) {
    if (!this.connection) {
      await this.connect();
    }

    const publishChannel = await this.connection.createChannel();
    await publishChannel.assertExchange(publisherConfig.exchange, 'topic', { durable: true });

    const msg = Buffer.from(JSON.stringify(message));

    publishChannel.publish(publisherConfig.exchange, routingKey, msg, {
      persistent: true,
      contentType: 'application/json'
    })
    console.log('JSON message published:', message);

    setTimeout(() => {
      publishChannel.close();
      this.connection.close();
    }, 500);

  }

  async consume(queue: QueueConfig) {
    const queueName = `${consumerConfig.prefix}${queue.name}`;

    await this.channel.assertQueue(queueName, {
      durable: true,
      exclusive: false,
      autoDelete: false,
    });

    if (queue.exchange && queue.routingKey) {
      await this.channel.bindQueue(queueName, queue.exchange, queue.routingKey);
    }

    await this.channel.consume(
      queueName,
      async (msg) => {
        {
          if (!msg) {
            return console.error(`Invalid incoming message`);
          }
          let content = msg?.content?.toString();
          try {
            content = JSON.parse(content);
          } catch (parseError) {
            console.log(`Received not JSON message from ${queueName}`);
          }
          console.log(`Processing ${queueName}...`);
          const result = await queue.method(content);
          console.log(`Processed ${queueName}`);
          if (result && result.code === 500) {
            await this.processError(msg, queueName);
          }
          this.channel.ack(msg);
        }
      },
      {
        noAck: false,
      }
    );
  }

  private async processError(msg: ConsumeMessage, queue: string) {
    const maxAttempts = 3;

    if (!msg.properties.headers) {
      msg.properties.headers = {};
    }

    if (!msg.properties.headers?.attempt) {
      msg.properties.headers.attempt = 0;
    }
    if (!this.channel) {
      await this.connect();
    }
    msg.properties.headers.attempt++;

    if (
      msg.properties.headers.attempt < maxAttempts &&
      msg.properties.deliveryMode
    ) {
      this.channel.sendToQueue(queue, msg.content, {
        headers: msg.properties.headers,
        deliveryMode: msg.properties.deliveryMode,
      });
    } else {
      this.channel.sendToQueue(consumerConfig.errorQueue, msg.content, {
        headers: msg.properties.headers,
        deliveryMode: msg.properties.deliveryMode
          ? msg.properties.deliveryMode
          : 2,
      });
    }
  }
}

export const mqConnection = new RabbitMQConnection();
