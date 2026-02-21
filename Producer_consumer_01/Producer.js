import amqp from "amqplib";


async function sendMailProducer(){
    // make connection with amqplib
    try{
        const connection = await amqp.connect("amqp://localhost");
        // create channel
        const channel = await connection.createChannel();
        const exchange = "mail-exchnage";
        const routerKey = "send-mail";
        const queueName="mail-queue";
        const message={
            to:"vikash@gmail.com",
            from:"vika@gmail.com",
            subject:"mail",
            body:"hello from rabbitMQ"
        }
        // create exchnage
        await channel.assertExchange(exchange,"direct", {durable:false});
        // create queue
        await channel.assertQueue(queueName,{durable:false});
        // binding
         await channel.bindQueue(queueName, exchange, routerKey);
         // publish

         await channel.publish(exchange, routerKey, Buffer.from(JSON.stringify(message)));
         setTimeout(()=>{
            channel.close();

         },50000)
         console.log("mail sent by service", message)



    }catch(error){
        console.log(error);

    }

}

sendMailProducer();