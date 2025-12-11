# Healthcare DApp - Quick Setup Script

## Windows Setup

### Step 1: Install Dependencies
```cmd
npm install
cd frontend
npm install
cd ..
```

### Step 2: Compile Contracts
```cmd
npx hardhat compile
```

### Step 3: Run Tests
```cmd
npx hardhat test
```

### Step 4: Start Hardhat Node (Keep this terminal open)
```cmd
npx hardhat node
```

### Step 5: Deploy Contract (In a new terminal)
```cmd
npx hardhat ignition deploy ignition/modules/HealthcareRegistry.ts --network hardhatMainnet
```

**IMPORTANT:** Copy the deployed contract address and update it in `frontend/src/config/contract.ts`

### Step 6: Start Frontend (In a new terminal)
```cmd
cd frontend
npm run dev
```

### Step 7: Configure MetaMask
1. Open MetaMask
2. Add Network:
   - Network Name: Hardhat Local
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 31337
   - Currency Symbol: ETH
3. Import test account using private key from Hardhat node output

### Step 8: Open Application
Visit http://localhost:3000

## Useful Commands

### Hardhat Commands
- `npx hardhat compile` - Compile contracts
- `npx hardhat test` - Run tests
- `npx hardhat node` - Start local node
- `npx hardhat clean` - Clean artifacts

### Frontend Commands
- `cd frontend && npm run dev` - Start dev server
- `cd frontend && npm run build` - Build for production
- `cd frontend && npm run start` - Start production server

## Quick Test Account

When Hardhat node starts, it provides 20 test accounts with 10,000 ETH each.
Copy any private key and import it to MetaMask.

Example:
```
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```
