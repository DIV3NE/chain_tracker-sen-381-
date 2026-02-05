const express = require('express');
const cors = require('cors');
const { Blockchain } = require('./Blockchain');
const Contract = require('./smart-contract');

const app = express();

// FIX 1: MUST be in this order to allow communication
app.use(cors()); 
app.use(express.json()); 

const bcl = new Blockchain();
const sc = new Contract();

app.post('/farmer/send', (req, res) => {
    // FIX 2: Ensure data exists before processing
    if (!req.body.product || !req.body.qty) {
        return res.status(400).json({ success: false, message: "Missing data" });
    }
    
    const { product, qty } = req.body;
    const result = sc.createShipment(product, qty);
    
    bcl.addTransaction(result.batch);
    bcl.minePendingTransactions();
    res.json(result);
});

app.post('/warehouse/verify', (req, res) => {
    const { id, received, outgoing } = req.body;
    
    // FIX 3: Force numbers for equality check to prevent "10" === 10 failure
    const result = sc.verify(parseInt(id), parseInt(received), parseInt(outgoing));
    
    if (result.success) {
        bcl.addTransaction(result.batch);
        bcl.minePendingTransactions();
    }
    res.json(result);
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));