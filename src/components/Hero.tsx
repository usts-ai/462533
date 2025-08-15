import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Hero: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: 'spring', 
        stiffness: 100, 
        damping: 15 
      }
    }
  };

  const decorationVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 0.7,
      transition: { 
        duration: 1.5,
        ease: "easeOut" 
      }
    }
  };

  return (
    <section id="accueil" className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* Grid pattern */}
        <div className="absolute w-full h-full bg-[url('https://images.unsplash.com/photo-1639322537504-6427a16b0a28?q=80&w=2832&auto=format&fit=crop')] bg-cover opacity-10"></div>
        
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-500 rounded-full filter blur-[100px] opacity-20"
          variants={decorationVariants}
          initial="hidden"
          animate="visible"
        />
        <motion.div
          className="absolute bottom-20 -left-20 w-80 h-80 bg-blue-700 rounded-full filter blur-[120px] opacity-20"
          variants={decorationVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          className="flex flex-col lg:flex-row items-center justify-between gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <div className="lg:w-1/2">
            <motion.h1 
              variants={itemVariants} 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="block">Connectez votre</span>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Wallet Blockchain</span>
              <span className="block">en toute sécurité</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants} 
              className="text-xl text-gray-300 mb-8 max-w-lg"
            >
              Une solution simple et sécurisée pour connecter vos portefeuilles de cryptomonnaies et interagir avec les applications décentralisées (dApps).
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('connect-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Commencer
              </motion.button>
              
              <motion.button
                className="bg-gray-800/60 backdrop-blur-sm hover:bg-gray-700/60 text-white border border-gray-700 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('fonctionnalités')?.scrollIntoView({ behavior: 'smooth' })}
              >
                En savoir plus
              </motion.button>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="mt-12 flex flex-wrap items-center gap-8"
            >
              <p className="text-gray-400 font-medium">Compatible avec</p>
              <div className="flex flex-wrap gap-6">
                <div className="p-2 bg-gray-800/50 backdrop-blur-sm rounded-lg flex items-center">
                  <img src="https://images.unsplash.com/photo-1622790698141-94e30457ef12?q=80&w=1472&auto=format&fit=crop" alt="MetaMask" className="w-8 h-8 rounded-full object-cover mr-2" />
                  <span className="text-white/90">MetaMask</span>
                </div>
                <div className="p-2 bg-gray-800/50 backdrop-blur-sm rounded-lg flex items-center">
                  <img src="https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=1374&auto=format&fit=crop" alt="Trust Wallet" className="w-8 h-8 rounded-full object-cover mr-2" />
                  <span className="text-white/90">Trust Wallet</span>
                </div>
                <div className="p-2 bg-gray-800/50 backdrop-blur-sm rounded-lg flex items-center">
                  <img src="https://images.unsplash.com/photo-1621501103258-d0918a418395?q=80&w=1470&auto=format&fit=crop" alt="Coinbase" className="w-8 h-8 rounded-full object-cover mr-2" />
                  <span className="text-white/90">Coinbase</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            variants={itemVariants}
            className="lg:w-1/2"
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-md opacity-70"></div>
              <div className="relative bg-gray-900 p-6 rounded-2xl shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 gap-6">
                  {/* Wallet Connect Interface */}
                  <div className="rounded-xl bg-gray-800/50 backdrop-blur-sm p-5">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-xl">Connexion au portefeuille</h3>
                      <div className="h-3 w-3 bg-green-500 rounded-full pulse-animation"></div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-blue-500 mr-3 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-white font-medium">MetaMask</h4>
                            <p className="text-gray-400 text-sm">Connectez avec l'extension MetaMask</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-purple-500 mr-3 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-white font-medium">Wallet Connect</h4>
                            <p className="text-gray-400 text-sm">Scannez le QR code avec votre app</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-yellow-500 mr-3 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-white font-medium">Coinbase Wallet</h4>
                            <p className="text-gray-400 text-sm">Connectez avec Coinbase Wallet</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 text-center">
                      <p className="text-gray-400 text-sm mb-4">🛡️ Connexion sécurisée & anonyme</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
