class Block {
    constructor(index, timestamp, transactions, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.transactions = transactions;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    calculateHash() {
        const data = this.index + this.timestamp + JSON.stringify(this.transactions) + this.previousHash + this.nonce;
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            hash = ((hash << 5) - hash) + data.charCodeAt(i);
            hash |= 0; // Convert to 32bit integer
        }
        return '0x' + Math.abs(hash).toString(16).padStart(64, '0');
    }

    mineBlock(difficulty) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join('0')) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
    }
}

class Blockchain {
    constructor() {
        this.chain = [new Block(0, Date.now(), "Genesis Block", "0")];
        this.difficulty = 2;
        this.pendingTransactions = [];
    }

    getLatestBlock() { return this.chain[this.chain.length - 1]; }

    addTransaction(tx) { this.pendingTransactions.push(tx); }

    minePendingTransactions() {
        let block = new Block(this.chain.length, Date.now(), this.pendingTransactions, this.getLatestBlock().hash);
        block.mineBlock(this.difficulty);
        this.chain.push(block);
        this.pendingTransactions = [];
        return block;
    }
}

module.exports = { Blockchain };