const kafka = require('../utils/kafkaClient');
const consumer = kafka.consumer({ groupId: 'notification-group' });
const producer = kafka.producer();  // For forwarding to other topics

const run = async () => {
  await consumer.connect();
  // Subscribe to transactions topic
  await consumer.subscribe({ topics: ['transactions'], fromBeginning: true });
  await producer.connect();

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const event = JSON.parse(message.value.toString());
      console.log(`Processing transaction: ${event.type} for ${event.accountId}`);

      if (event.amount > 1000) {  // Simple fraud rule
        console.log(`Fraud alert triggered for account ${event.accountId}`);
        await producer.send({ topic: 'fraud-alerts', messages: [{ value: JSON.stringify(event) }] });
      } else {
        const notification = { ...event, msg: `${event.type} of $${event.amount} successful` };
        await producer.send({ topic: 'notifications', messages: [{ value: JSON.stringify(notification) }] });
      }
    }
  });
};

run().catch(console.error);
