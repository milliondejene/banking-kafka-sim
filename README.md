# Banking Kafka Simulator

This project simulates a banking backend with Kafka for event processing.

## Setup

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Start Kafka**:
    Make sure your Kafka broker is running on `localhost:9092`.
    If using Homebrew:

    ```bash
    brew services start kafka
    ```

3.  **Create Topics**:
    (If not already created)
    ```bash
    kafka-topics --create --topic transactions --bootstrap-server localhost:9092 --partitions 3 --replication-factor 1
    kafka-topics --create --topic notifications --bootstrap-server localhost:9092 --partitions 2 --replication-factor 1
    kafka-topics --create --topic sms-alerts --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
    kafka-topics --create --topic fraud-alerts --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
    ```

## Running the Application

1.  **Start the API Server**:

    ```bash
    npm start
    ```

    Values: `http://localhost:3000/transaction`

2.  **Start Consumers** (in separate terminals):
    ```bash
    npm run consumer:notify
    npm run consumer:sms
    ```

## Testing

Send a transaction using curl:

```bash
curl -X POST http://localhost:3000/transaction \
  -H "Content-Type: application/json" \
  -d '{"accountId": "12345", "type": "deposit", "amount": 1500}'
```

This should trigger:

1.  Transaction event -> `transactions` topic
2.  Notification consumer -> processes it
3.  Fraud check -> if amount > 1000, sends to `fraud-alerts`. Else to `notifications`.
4.  SMS consumer -> reads `notifications` and logs SMS.
