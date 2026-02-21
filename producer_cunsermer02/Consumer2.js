import amqp from "amqplib";

const receivePaymentMessage = async () => {
  try {
    const conn = await amqp.connect("amqp://localhost");
    const channel = await conn.createChannel();

    const exchange = "notification_exchange";
    const queue = "payment_queue";

    await channel.assertExchange(exchange, "topic", { durable: true });
    await channel.assertQueue(queue, { durable: true });

    await channel.bindQueue(queue, exchange, "payment.*");

    console.log("💰 Payment service waiting...");

    channel.consume(queue, (message) => {
      if (message) {
        console.log(
          "💳 Payment event:",
          JSON.parse(message.content.toString())
        );
        channel.ack(message);
      }
    });
  } catch (error) {
    console.log(error);
  }
};

receivePaymentMessage();
