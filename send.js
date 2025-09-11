const amqp = require('amqplib');

async function producer(){
    try{
        const conn = await amqp.connect('amqp://localhost');
        const channel = conn.createChannel();

        const queue1 = 'harman2';

        const message = "Hi Harman team";


       (await channel).assertQueue(queue1,{durable:false});
        (await channel).sendToQueue(queue1,Buffer.from(message))
        setTimeout(() =>{

            conn.close();
            process.exit(0);

        },500)


    }catch(err){
        console.log("Error",err)
    }

}

producer()