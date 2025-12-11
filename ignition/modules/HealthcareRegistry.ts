import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const HealthcareRegistryModule = buildModule("HealthcareRegistryModule", (m) => {
    const healthcareRegistry = m.contract("HealthcareRegistry");

    return { healthcareRegistry };
});

export default HealthcareRegistryModule;
