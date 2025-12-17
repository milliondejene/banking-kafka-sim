const express = require('express');
const app = express();
const transactionProducer = require('../producers/transactionProducer');

app.use(express.json());

app.post('/transaction', async (req, res) => {
  const { accountId, type, amount } = req.body;  // e.g., { accountId: '123', type: 'deposit', amount: 100 }
  try {
    await transactionProducer.sendTransaction({ accountId, type, amount, timestamp: Date.now() });
    res.status(200).json({ message: 'Transaction processed' });
  } catch (error) {
    console.error('Error sending transaction:', error);
    res.status(500).json({ error: 'Failed to process' });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
