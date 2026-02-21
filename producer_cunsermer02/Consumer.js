import amqp from "amqplib";

const receiveMessage = async () => {
  try {
    const conn = await amqp.connect("amqp://localhost");
    const channel = await conn.createChannel();

    const exchange = "notification_exchange";
    const queue = "order_queue";

    await channel.assertExchange(exchange, "topic", { durable: true });
    await channel.assertQueue(queue, { durable: true });

    // ✅ THIS WAS MISSING
    await channel.bindQueue(queue, exchange, "order.*");

    console.log("📥 Waiting for messages...");

    channel.consume(queue, (message) => {
      if (message) {
        console.log(
          "📦 Order microservice:",
          JSON.parse(message.content.toString())
        );
        channel.ack(message);
      }
    });
  } catch (error) {
    console.log(error);
  }
};

receiveMessage();
