// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract HealthcareRegistry {
    struct Patient {
        uint256 id;
        string name;
        uint256 age;
        string medicalHistory;
        address walletAddress;
        bool isRegistered;
        uint256 registrationDate;
    }

    struct Doctor {
        uint256 id;
        string name;
        string specialization;
        string licenseNumber;
        address walletAddress;
        bool isRegistered;
        uint256 registrationDate;
    }

    mapping(address => Patient) public patients;
    mapping(address => Doctor) public doctors;

    address[] public patientAddresses;
    address[] public doctorAddresses;

    uint256 public patientCount;
    uint256 public doctorCount;

    event PatientAdded(
        uint256 indexed id,
        string name,
        address indexed walletAddress,
        uint256 registrationDate
    );

    event DoctorAdded(
        uint256 indexed id,
        string name,
        string specialization,
        address indexed walletAddress,
        uint256 registrationDate
    );

    modifier notAlreadyRegisteredAsPatient() {
        require(
            !patients[msg.sender].isRegistered,
            "Already registered as patient"
        );
        _;
    }

    modifier notAlreadyRegisteredAsDoctor() {
        require(
            !doctors[msg.sender].isRegistered,
            "Already registered as doctor"
        );
        _;
    }

    function addPatient(
        string memory _name,
        uint256 _age,
        string memory _medicalHistory
    ) public notAlreadyRegisteredAsPatient {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(_age > 0 && _age < 150, "Invalid age");

        patientCount++;

        patients[msg.sender] = Patient({
            id: patientCount,
            name: _name,
            age: _age,
            medicalHistory: _medicalHistory,
            walletAddress: msg.sender,
            isRegistered: true,
            registrationDate: block.timestamp
        });

        patientAddresses.push(msg.sender);

        emit PatientAdded(patientCount, _name, msg.sender, block.timestamp);
    }

    function addDoctor(
        string memory _name,
        string memory _specialization,
        string memory _licenseNumber
    ) public notAlreadyRegisteredAsDoctor {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(
            bytes(_specialization).length > 0,
            "Specialization cannot be empty"
        );
        require(
            bytes(_licenseNumber).length > 0,
            "License number cannot be empty"
        );

        doctorCount++;

        doctors[msg.sender] = Doctor({
            id: doctorCount,
            name: _name,
            specialization: _specialization,
            licenseNumber: _licenseNumber,
            walletAddress: msg.sender,
            isRegistered: true,
            registrationDate: block.timestamp
        });

        doctorAddresses.push(msg.sender);

        emit DoctorAdded(
            doctorCount,
            _name,
            _specialization,
            msg.sender,
            block.timestamp
        );
    }

    function getPatient(
        address _address
    )
        public
        view
        returns (
            uint256 id,
            string memory name,
            uint256 age,
            string memory medicalHistory,
            address walletAddress,
            bool isRegistered,
            uint256 registrationDate
        )
    {
        Patient memory patient = patients[_address];
        return (
            patient.id,
            patient.name,
            patient.age,
            patient.medicalHistory,
            patient.walletAddress,
            patient.isRegistered,
            patient.registrationDate
        );
    }

    function getDoctor(
        address _address
    )
        public
        view
        returns (
            uint256 id,
            string memory name,
            string memory specialization,
            string memory licenseNumber,
            address walletAddress,
            bool isRegistered,
            uint256 registrationDate
        )
    {
        Doctor memory doctor = doctors[_address];
        return (
            doctor.id,
            doctor.name,
            doctor.specialization,
            doctor.licenseNumber,
            doctor.walletAddress,
            doctor.isRegistered,
            doctor.registrationDate
        );
    }

    function getAllPatients() public view returns (address[] memory) {
        return patientAddresses;
    }

    function getAllDoctors() public view returns (address[] memory) {
        return doctorAddresses;
    }

    function isPatient(address _address) public view returns (bool) {
        return patients[_address].isRegistered;
    }

    function isDoctor(address _address) public view returns (bool) {
        return doctors[_address].isRegistered;
    }
}
