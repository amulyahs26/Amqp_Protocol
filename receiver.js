const amqp = require('amqplib');

async function receiver(){
    try{
        const conn = await amqp.connect('amqp://localhost');
        const channel = conn.createChannel();

        const queue1 = 'harman';

        const message = "Hi Harman team";


       (await channel).assertQueue(queue1,{durable:false});
        // (await channel).sendToQueue(queue1,Buffer.from(message))

        (await channel).consume(queue1,(msg) =>{
            console.log("message received",msg.content.toString())
        },{noAck:true})
        // setTimeout(() =>{

        //     conn.close();
        //     process.exit(0);

        // },500)


    }catch(err){
        console.log("Error",err)
    }

}

receiver()