import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ConnectWallet from '../components/ConnectWallet';
import Security from '../components/Security';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');

  const handleConnect = (address: string) => {
    setIsConnected(true);
    setWalletAddress(address);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-[#0d1b2a] text-white overflow-hidden">
      <Header isConnected={isConnected} walletAddress={walletAddress} onDisconnect={handleDisconnect} />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <ConnectWallet onConnect={handleConnect} isConnected={isConnected} walletAddress={walletAddress} />
        <Features />
        <Security />
        <FAQ />
        <Footer />
      </motion.div>
    </div>
  );
};

export default HomePage;
