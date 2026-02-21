import amqp from "amqplib";
const consumeNewComment=async()=>{
    try{
        const conn= await amqp.connect("amqp://localhost");
        const channel = await conn.createChannel();

        const exchnage="headers_exchange";
        const exchangeType="headers";
        await channel.assertExchange(exchnage,exchangeType,{durable:true});
        const q=await channel.assertQueue("",{exclusive:true});
        console.log("waiting for  comment notification");
        await channel.bindQueue(q.queue,exchnage,"",{
            "x-match":"any",
            "notification-type":"comment",
            "content-type":"vlog"
        });
        channel.consume(q.queue,(msg)=>{
            if(msg!=null){
                const message=msg.content.toString();
                console.log("Received new comments",message)
            }
             channel.ack(msg);
        })
        
    }catch(error){
        console.log(error);

    }
}
consumeNewComment();