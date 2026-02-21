import amqp from "amqplib";
const consumeNewVideo=async()=>{
    try{
        const conn= await amqp.connect("amqp://localhost");
        const channel = await conn.createChannel();

        const exchnage="headers_exchange";
        const exchangeType="headers";
        await channel.assertExchange(exchnage,exchangeType,{durable:true});
        const q=await channel.assertQueue("",{exclusive:true});
        console.log("waiting for new video notification");
        await channel.bindQueue(q.queue,exchnage,"",{
            "x-match":"all",
            "notification-type":"new_video",
            "content-type":"video"
        });
        channel.consume(q.queue,(msg)=>{
            if(msg!=null){
                const message=msg.content.toString();
                console.log("Received new vidoe",message)
            }
            channel.ack(msg);
        })
        
    }catch(error){
        console.log(error);

    }
}
consumeNewVideo()