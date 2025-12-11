import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * Deployment script for HealthcareRegistry contract
 * 
 * Usage:
 * - Local: npx hardhat ignition deploy ignition/modules/HealthcareRegistry.ts --network hardhatMainnet
 * - Sepolia: npx hardhat ignition deploy ignition/modules/HealthcareRegistry.ts --network sepolia
 */
const HealthcareRegistryModule = buildModule("HealthcareRegistryModule", (m) => {
    const healthcareRegistry = m.contract("HealthcareRegistry");

    return { healthcareRegistry };
});

export default HealthcareRegistryModule;
