# ⛓️ ECDSA Blockchain Miner (Proof of Work Simulation)

A JavaScript-based simulation of a blockchain miner component, built as part of the Alchemy University Web3 Developer program.

## 🚀 Features Implemented:

- **Mempool Management:** Developed a transaction pool to buffer incoming user transactions before they are mined into blocks.
- **Block Structuring:** Created logic to dynamically bundle transactions into distinct blocks using unique block IDs.
- **Cryptographic Security:** Applied `crypto-js` to stringify and hash full blocks using the **SHA256** algorithm.
- **Proof of Work (PoW) Consensus:** Built a `while` loop that increments a `nonce` to find a block hash that satisfies a strict `TARGET_DIFFICULTY` using JavaScript `BigInt` comparison.

## 🛠️ Tech Stack:

- JavaScript (ES6+)
- Node.js
- Crypto-JS (SHA256)
