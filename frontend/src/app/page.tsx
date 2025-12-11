'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import ConnectWallet from '@/components/ConnectWallet';
import AddPatient from '@/components/AddPatient';
import AddDoctor from '@/components/AddDoctor';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'patient' | 'doctor'>('patient');
  const [mounted, setMounted] = useState(false);
  const { isConnected } = useAccount();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show loading state until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Healthcare Registry DApp
            </h1>
            <p className="text-xl text-gray-600">Loading...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Healthcare Registry DApp
          </h1>
          <p className="text-xl text-gray-600">
            Decentralized Patient & Doctor Management System
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="px-4 py-2 bg-primary-100 rounded-lg">
              <span className="text-sm font-medium text-primary-800">
                🏥 Blockchain-Powered Healthcare
              </span>
            </div>
          </div>
        </div>

        {/* Connect Wallet Section */}
        {!isConnected ? (
          <div className="max-w-md mx-auto">
            <ConnectWallet />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Wallet Status */}
            <div className="flex justify-center">
              <ConnectWallet />
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setActiveTab('patient')}
                className={`px-8 py-3 font-semibold rounded-lg transition-all duration-200 ${
                  activeTab === 'patient'
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                👤 Register Patient
              </button>
              <button
                onClick={() => setActiveTab('doctor')}
                className={`px-8 py-3 font-semibold rounded-lg transition-all duration-200 ${
                  activeTab === 'doctor'
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                👨‍⚕️ Register Doctor
              </button>
            </div>

            {/* Content Area */}
            <div className="mt-8">
              {activeTab === 'patient' ? <AddPatient /> : <AddDoctor />}
            </div>

            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl mb-2">🔒</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Secure</h3>
                <p className="text-sm text-gray-600">
                  All data is stored on the blockchain, ensuring immutability and security
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Fast</h3>
                <p className="text-sm text-gray-600">
                  Quick registration process powered by smart contracts
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl mb-2">🌐</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Decentralized</h3>
                <p className="text-sm text-gray-600">
                  No central authority - powered by blockchain technology
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
