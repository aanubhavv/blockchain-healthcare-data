# Healthcare Registry DApp - Hardhat 3 Project

A decentralized healthcare management system built with Hardhat 3, Next.js, and MetaMask integration. This DApp allows users to register patients and doctors on the blockchain with a modern, user-friendly interface.

## 🌟 Features

- **Patient Registration**: Register patients with name, age, and medical history
- **Doctor Registration**: Register doctors with name, specialization, and license number
- **MetaMask Integration**: Secure wallet connection for blockchain transactions
- **Real-time Updates**: Transaction status and confirmations
- **Responsive Design**: Beautiful UI with Tailwind CSS
- **Blockchain Security**: Immutable records on Ethereum

## 🏗️ Project Structure

```
├── contracts/              # Solidity smart contracts
│   └── HealthcareRegistry.sol
├── test/                  # Smart contract tests
│   └── HealthcareRegistry.ts
├── ignition/modules/      # Deployment scripts
│   └── HealthcareRegistry.ts
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/          # Next.js app directory
│   │   ├── components/   # React components
│   │   └── config/       # Configuration files
│   └── package.json
└── hardhat.config.ts     # Hardhat 3 configuration
```

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MetaMask browser extension
- Git

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
cd frontend
npm install
cd ..
```

### 2. Compile Smart Contracts

```bash
npx hardhat compile
```

### 3. Run Tests

```bash
npx hardhat test
```

### 4. Start Local Hardhat Node

Open a new terminal and run:

```bash
npx hardhat node
```

Keep this terminal running. It starts a local Ethereum network at `http://127.0.0.1:8545/`

### 5. Deploy Smart Contracts

In another terminal:

```bash
npx hardhat ignition deploy ignition/modules/HealthcareRegistry.ts --network hardhatMainnet
```

**⚠️ Important:** After deployment, copy the contract address and update `frontend/src/config/contract.ts`:

```typescript
export const HEALTHCARE_REGISTRY_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS' as const;
```

### 6. Configure MetaMask

1. Open MetaMask extension
2. Add a new network:
   - **Network Name**: Hardhat Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH

3. Import a test account:
   - Copy a private key from the Hardhat node terminal output
   - In MetaMask: **Account Menu → Import Account → Paste Private Key**

### 7. Run Frontend

```bash
cd frontend
npm run dev
```

Visit **http://localhost:3000** in your browser and connect your MetaMask wallet!

## 🎯 Using the DApp

1. **Connect Wallet**: Click "Connect with MetaMask" button
2. **Register Patient**: 
   - Click "Register Patient" tab
   - Fill in name, age, and medical history
   - Click "Register Patient" and confirm transaction in MetaMask
3. **Register Doctor**:
   - Click "Register Doctor" tab
   - Fill in name, specialization, and license number
   - Click "Register Doctor" and confirm transaction in MetaMask

## 📝 Smart Contract Functions

### Write Functions
- `addPatient(string name, uint256 age, string medicalHistory)` - Register a new patient
- `addDoctor(string name, string specialization, string licenseNumber)` - Register a new doctor

### Read Functions
- `getPatient(address)` - Get patient details
- `getDoctor(address)` - Get doctor details
- `getAllPatients()` - Get all patient addresses
- `getAllDoctors()` - Get all doctor addresses
- `isPatient(address)` - Check if address is registered as patient
- `isDoctor(address)` - Check if address is registered as doctor
- `patientCount()` - Total number of patients
- `doctorCount()` - Total number of doctors

## 🧪 Testing

Run all tests:
```bash
npx hardhat test
```

Run with gas reporting:
```bash
REPORT_GAS=true npx hardhat test
```

## 🛠️ Technology Stack

- **Blockchain**: Ethereum (Hardhat 3)
- **Smart Contracts**: Solidity ^0.8.28
- **Frontend**: Next.js 14 (App Router)
- **Web3 Library**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS
- **Testing**: Hardhat Toolbox with Viem
- **TypeScript**: Full type safety

## 🔐 Security Features

- ✅ Prevents duplicate registrations
- ✅ Input validation on-chain
- ✅ Blockchain immutability
- ✅ MetaMask transaction signing
- ✅ Event logging for all operations

## 🐛 Troubleshooting

### MetaMask Connection Issues
- Ensure you're on the Hardhat Local network (Chain ID: 31337)
- Clear MetaMask activity tab data
- Restart the Hardhat node

### Contract Not Found Error
- Verify the contract address in `frontend/src/config/contract.ts`
- Ensure Hardhat node is running
- Redeploy the contract if needed

### Transaction Failures
- Check sufficient ETH balance in MetaMask
- Ensure Hardhat node is running
- Check browser console for detailed errors

## 📦 Deployment to Testnet (Optional)

To deploy to Sepolia:

1. Create `.env` file in root:
```bash
SEPOLIA_RPC_URL=your_alchemy_or_infura_url
SEPOLIA_PRIVATE_KEY=your_wallet_private_key
```

2. Deploy:
```bash
npx hardhat ignition deploy ignition/modules/HealthcareRegistry.ts --network sepolia
```

3. Update contract address in `frontend/src/config/contract.ts`

## 📚 Learn More

- [Hardhat 3 Documentation](https://hardhat.org/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)

## 📄 License

MIT License

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using Hardhat 3, Next.js, and Web3 technologies

### Make a deployment to Sepolia

This project includes an example Ignition module to deploy the contract. You can deploy this module to a locally simulated chain or to Sepolia.

To run the deployment to a local chain:

```shell
npx hardhat ignition deploy ignition/modules/Counter.ts
```

To run the deployment to Sepolia, you need an account with funds to send the transaction. The provided Hardhat configuration includes a Configuration Variable called `SEPOLIA_PRIVATE_KEY`, which you can use to set the private key of the account you want to use.

You can set the `SEPOLIA_PRIVATE_KEY` variable using the `hardhat-keystore` plugin or by setting it as an environment variable.

To set the `SEPOLIA_PRIVATE_KEY` config variable using `hardhat-keystore`:

```shell
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
```

After setting the variable, you can run the deployment with the Sepolia network:

```shell
npx hardhat ignition deploy --network sepolia ignition/modules/Counter.ts
```
