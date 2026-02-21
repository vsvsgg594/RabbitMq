import amqp from "amqplib";
const consumeNewStreaming=async()=>{
    try{
        const conn= await amqp.connect("amqp://localhost");
        const channel = await conn.createChannel();

        const exchnage="headers_exchange";
        const exchangeType="headers";
        await channel.assertExchange(exchnage,exchangeType,{durable:true});
        const q=await channel.assertQueue("",{exclusive:true});
        console.log("waiting for  live notification");
        await channel.bindQueue(q.queue,exchnage,"",{
            "x-match":"all",
            "notification-type":"live_stream",
            "content-type":"gaming"
        });
        channel.consume(q.queue,(msg)=>{
            if(msg!=null){
                const message=msg.content.toString();
                console.log("Received new streaming",message)
            }
            channel.ack(msg);
        })
        
    }catch(error){
        console.log(error);

    }
}
consumeNewStreaming();