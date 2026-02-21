import amqp from "amqplib";
// cunsumer
async function reveicedMail(){
    try{
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();
        await channel.assertQueue("mail-queue", {durable:false});
        await channel.consume("mail-queue",(message)=>{
            if(message!=null){
                console.log("Reveiced Mail", JSON.parse(message.content));
                channel.ack(message);
            }
        })

    }catch(error){

    }

}

reveicedMail();