import amqp from "amqplib";

const sendMessage = async (routingKey, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "notification_exchange";

    await channel.assertExchange(exchange, "topic", { durable: true });

    channel.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message))
    );

    console.log("✅ Message sent");

    setTimeout(() => {
      channel.close();
      connection.close();
    }, 500);
  } catch (error) {
    console.log(error);
  }
};

sendMessage("order.place", { orderId: 1234, status: "placed" });

sendMessage("payment.processed", {paymentId:123, status:"process"})