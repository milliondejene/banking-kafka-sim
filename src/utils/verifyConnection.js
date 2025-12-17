const kafka = require('./kafkaClient');

async function verifyConnection() {
  const admin = kafka.admin();

  console.log('Testing Kafka Connection...');
  
  try {
    await admin.connect();
    console.log('✅ Connection to Kafka broker successful!');
    
    const info = await admin.describeCluster();
    console.log('Cluster Info:', {
      brokers: info.brokers,
      controller: info.controller,
      clusterId: info.clusterId
    });

    await admin.disconnect();
  } catch (error) {
    console.error('❌ Failed to connect to Kafka:', error);
    process.exit(1);
  }
}

verifyConnection();
