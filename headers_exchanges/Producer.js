import amqp from "amqplib";


const sendMail=async(headers,message)=>{
    try{
        const conn= await amqp.connect("amqp://localhost");
        const channel=await conn.createChannel();
        const exchnage="headers_exchange";
        const exchangeType="headers";
        await channel.assertExchange(exchnage,exchangeType,{durable:true});
        channel.publish(exchnage,"",Buffer.from(message),{persistent:true,headers})
        setTimeout(() => {
            conn.close();
        }, 5000);

    }catch(error){
        console.log(error);

    }

}

sendMail({"x-match":"all","notification-type":"new_video","content-type":"video"},"New music video uplaoded");
sendMail({"x-match":"all","notification-type":"live_stream","content_type":"gaming"},"Gaming start streaming");
sendMail({"x-match":"any","notification-type":"comment","content-type":"vlog"},"New comment post on vlog");