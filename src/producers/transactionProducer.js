const kafka = require('../utils/kafkaClient');
const producer = kafka.producer();

const sendTransaction = async (event) => {
  await producer.connect();
  try {
    await producer.send({
      topic: 'transactions',
      messages: [{ key: event.accountId, value: JSON.stringify(event) }],  // Key for partitioning
      acks: -1  // All replicas must ack (reliability)
    });
  } finally {
    await producer.disconnect();
  }
};

module.exports = { sendTransaction };
