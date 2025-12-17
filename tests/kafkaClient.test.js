const { Kafka } = require('kafkajs');
const kafka = require('../src/utils/kafkaClient');

// Mock kafkajs
jest.mock('kafkajs', () => {
  return {
    Kafka: jest.fn(() => ({
      producer: jest.fn(),
      consumer: jest.fn(),
    })),
  };
});

describe('Kafka Client', () => {
  beforeEach(() => {
    // Clear all instances and calls to constructor and all methods:
    Kafka.mockClear();
  });

  test('should create a Kafka instance with correct configuration', () => {
    // We need to re-require to trigger the execution of the top-level code in kafkaClient.js
    // providing a fresh environment or ensure the mock works as expected.
    // Since kafkaClient.js exports an instance created at top level, 
    // we primarily check if Kafka constructor was called with expected params.
    
    expect(Kafka).toHaveBeenCalledTimes(1);
    expect(Kafka).toHaveBeenCalledWith({
      clientId: 'banking-sim',
      brokers: ['localhost:9092'], // Default value
    });
  });

  test('should use KAFKA_BROKERS from environment if present', () => {
    // Reset modules to reload kafkaClient with new env vars
    jest.resetModules();
    process.env.KAFKA_BROKERS = 'broker1:9092,broker2:9092';
    
    // Re-require the client
    require('../src/utils/kafkaClient');

    expect(Kafka).toHaveBeenCalledWith(expect.objectContaining({
      brokers: ['broker1:9092', 'broker2:9092'],
    }));
    
    // Cleanup
    delete process.env.KAFKA_BROKERS;
  });
});
