import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ethers } from 'ethers';

interface ConnectWalletProps {
  onConnect: (address: string) => void;
  isConnected: boolean;
  walletAddress: string;
}

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onConnect, isConnected, walletAddress }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [showQRModal, setShowQRModal] = useState(false);

  const walletOptions = [
    { 
      id: 'metamask', 
      name: 'MetaMask', 
      logo: 'https://images.unsplash.com/photo-1622790698141-94e30457ef12?q=80&w=1472&auto=format&fit=crop',
      color: 'bg-orange-500' 
    },
    { 
      id: 'walletconnect', 
      name: 'WalletConnect', 
      logo: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=1374&auto=format&fit=crop',
      color: 'bg-blue-500' 
    },
    { 
      id: 'coinbase', 
      name: 'Coinbase Wallet', 
      logo: 'https://images.unsplash.com/photo-1621501103258-d0918a418395?q=80&w=1470&auto=format&fit=crop',
      color: 'bg-blue-600' 
    },
    { 
      id: 'trustwallet', 
      name: 'Trust Wallet', 
      logo: 'https://images.unsplash.com/photo-1620808339194-464b9a248d92?q=80&w=1374&auto=format&fit=crop',
      color: 'bg-cyan-500' 
    },
  ];

  const mockConnect = async (walletId: string) => {
    setIsLoading(true);
    setSelectedWallet(walletId);

    if (walletId === 'walletconnect') {
      setShowQRModal(true);
      setIsLoading(false);
      return;
    }

    try {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate a mock Ethereum address
      const mockAddress = ethers.Wallet.createRandom().address;
      onConnect(mockAddress);
      
      setIsLoading(false);
    } catch (error) {
      console.error('Erreur de connexion:', error);
      setIsLoading(false);
    }
  };

  const mockConnectViaQR = async () => {
    setIsLoading(true);
    
    try {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a mock Ethereum address
      const mockAddress = ethers.Wallet.createRandom().address;
      onConnect(mockAddress);
      
      setShowQRModal(false);
      setIsLoading(false);
    } catch (error) {
      console.error('Erreur de connexion QR:', error);
      setIsLoading(false);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.5 } 
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 25 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      transition: { duration: 0.2 } 
    }
  };

  return (
    <section id="connect-section" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-4xl mx-auto bg-gray-800/40 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="p-6 md:p-10">
            <div className="text-center mb-8">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                Connectez votre portefeuille
              </motion.h2>
              <motion.p 
                className="text-gray-300 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Choisissez votre portefeuille préféré pour accéder aux applications décentralisées en toute sécurité.
              </motion.p>
            </div>

            {isConnected ? (
              <motion.div
                className="bg-gray-700/50 backdrop-blur-sm p-6 rounded-xl text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Portefeuille connecté!</h3>
                <p className="text-gray-400 mb-4">Adresse: {walletAddress.slice(0, 8)}...{walletAddress.slice(-8)}</p>
                <div className="flex justify-center">
                  <motion.button
                    className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white px-6 py-3 rounded-lg font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('fonctionnalités')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Continuer vers les fonctionnalités
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {walletOptions.map((wallet) => (
                  <motion.div
                    key={wallet.id}
                    variants={itemVariants}
                    className={`p-5 rounded-xl bg-gray-700/30 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:bg-gray-700/50`}
                    whileHover={{ 
                      scale: 1.03, 
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => mockConnect(wallet.id)}
                  >
                    <div className="flex items-center">
                      <div className={`h-12 w-12 rounded-full ${wallet.color} mr-4 flex items-center justify-center overflow-hidden`}>
                        <img src={wallet.logo} alt={wallet.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{wallet.name}</h3>
                        <p className="text-gray-400 text-sm">
                          {selectedWallet === wallet.id && isLoading 
                            ? 'Connexion en cours...' 
                            : `Connecter avec ${wallet.name}`
                          }
                        </p>
                      </div>
                      {selectedWallet === wallet.id && isLoading && (
                        <div className="ml-auto">
                          <div className="animate-spin h-5 w-5 border-2 border-cyan-500 border-t-transparent rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                <motion.div 
                  className="sm:col-span-2 mt-4 text-center text-sm text-gray-400"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  En vous connectant, vous acceptez les <a href="#" className="text-cyan-400 hover:underline">Conditions d'utilisation</a> et la <a href="#" className="text-cyan-400 hover:underline">Politique de confidentialité</a>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQRModal && (
          <>
            <motion.div 
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={() => setShowQRModal(false)}
            />
            
            <motion.div 
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 rounded-xl p-6 md:p-8 max-w-md w-full z-50"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">WalletConnect</h3>
                <button 
                  className="text-gray-400 hover:text-white"
                  onClick={() => setShowQRModal(false)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg mx-auto w-64 h-64 relative mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1621501103258-d0918a418395?q=80&w=1470&auto=format&fit=crop" 
                      alt="QR Code" 
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6">Scannez ce code QR avec l'application WalletConnect pour vous connecter</p>
                
                {isLoading ? (
                  <div className="flex justify-center">
                    <div className="animate-spin h-8 w-8 border-4 border-cyan-500 border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <button
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-medium w-full"
                    onClick={mockConnectViaQR}
                  >
                    Simuler la connexion
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ConnectWallet;
