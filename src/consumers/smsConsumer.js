const kafka = require('../utils/kafkaClient');
const nodemailer = require('nodemailer');  // For simulated email/SMS

const consumer = kafka.consumer({ groupId: 'sms-group' });

// configured for simulation - won't actually send unless properly configured
const transporter = nodemailer.createTransport({
    jsonTransport: true 
});

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topics: ['notifications'], fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value.toString());
      console.log(`Queuing SMS: ${event.msg}`);
      // Simulate SMS sending
      // await transporter.sendMail({ from: 'system@bank.com', to: 'user@example.com', subject: 'Alert', text: event.msg });
    }
  });
};

run().catch(console.error);
