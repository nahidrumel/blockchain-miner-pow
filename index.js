const SHA256 = require('crypto-js/sha256');

// Cryptographic target for Proof of Work. The block hash must be numerically lower than this.
const TARGET_DIFFICULTY = BigInt(0x0fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff);
const MAX_TRANSACTIONS = 10;

// Global memory pool and blockchain ledger
const mempool = [];
const blocks = [];

/**
 * Adds an incoming transaction to the temporary memory pool (mempool).
 * @param {Object} transaction - The transaction data object to be added.
 */
function addTransaction(transaction) {
    mempool.push(transaction);
}

/**
 * Mines a new block by pulling transactions from the mempool 
 * and solving the Proof of Work (PoW) cryptographic puzzle.
 */
function mine() {
    // 1. Extract up to MAX_TRANSACTIONS from the mempool
    const transactions = mempool.splice(0, MAX_TRANSACTIONS);

    // 2. Initialize a new block structure with a starting nonce of 0
    const block = {
        id: blocks.length,
        transactions: transactions,
        nonce: 0,
    };

    // 3. Proof of Work Loop: Increment nonce until a valid hash is found
    while (true) {
        // Serialize the current block object state into a JSON string
        const blockString = JSON.stringify(block);

        // Generate the SHA256 hash of the serialized block string
        const blockHash = SHA256(blockString);

        // Convert the hexadecimal hash into a BigInt integer for numeric comparison
        const hashInt = BigInt(`0x${blockHash}`);

        // Target Difficulty condition check
        if (hashInt < TARGET_DIFFICULTY) {
            // Cryptographic puzzle solved! Attach the valid hash to the block.
            block.hash = blockHash;
            break; 
        }

        // If condition fails, increment nonce to change the block's entropy and retry
        block.nonce++;
    }

    // 4. Append the successfully mined block to the blockchain array
    blocks.push(block);
}

module.exports = {
    TARGET_DIFFICULTY,
    MAX_TRANSACTIONS,
    addTransaction, 
    mine, 
    blocks,
    mempool
};