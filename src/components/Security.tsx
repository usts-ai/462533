import React from 'react';
import { motion } from 'framer-motion';

const Security: React.FC = () => {
  const securityFeatures = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Cryptographie avancée",
      description: "Chiffrement de bout en bout avec les plus hauts standards de sécurité cryptographique pour protéger toutes vos transactions."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
        </svg>
      ),
      title: "Authentification sans mot de passe",
      description: "Authentification sécurisée basée sur votre portefeuille blockchain, éliminant les risques associés aux mots de passe traditionnels."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      title: "Transparence totale",
      description: "Validation explicite de chaque transaction avec affichage détaillé de toutes les actions avant approbation."
    }
  ];


  return (
    <section id="sécurité" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Sécurité de <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">niveau bancaire</span> pour vos actifs numériques
            </motion.h2>
            
            <motion.p 
              className="text-gray-300 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Notre intégration Wallet Connect utilise les protocoles de sécurité les plus avancés pour protéger vos actifs numériques et vos données personnelles contre toutes les menaces potentielles.
            </motion.p>
            
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {securityFeatures.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-4"
                  variants={itemVariants}
                >
                  <div className="flex-shrink-0 bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-xl">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              className="mt-10 flex items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex -space-x-2">
                <div className="h-10 w-10 rounded-full border-2 border-white bg-gray-800 flex items-center justify-center">
                  <span className="text-xs font-bold">ISO</span>
                </div>
                <div className="h-10 w-10 rounded-full border-2 border-white bg-gray-800 flex items-center justify-center">
                  <span className="text-xs font-bold">SOC2</span>
                </div>
                <div className="h-10 w-10 rounded-full border-2 border-white bg-gray-800 flex items-center justify-center">
                  <span className="text-xs font-bold">GDPR</span>
                </div>
              </div>
              <div className="ml-4">
                <span className="text-gray-300 text-sm">Conforme aux standards internationaux</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl blur opacity-30"></div>
              <div className="relative bg-gray-800/70 backdrop-blur-sm p-8 rounded-3xl overflow-hidden">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-cyan-500 rounded-full filter blur-3xl opacity-10"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                
                <h3 className="text-2xl font-bold mb-6">Fonctionnement de la sécurité</h3>
                
                <ul className="space-y-6">
                  <motion.li 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 bg-gray-700/50 h-8 w-8 rounded-full flex items-center justify-center">
                      <span className="text-cyan-400 font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Connexion sécurisée</h4>
                      <p className="text-gray-400 text-sm">Les utilisateurs se connectent via leur portefeuille sans partager leurs clés privées.</p>
                    </div>
                  </motion.li>
                  
                  <motion.li 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 bg-gray-700/50 h-8 w-8 rounded-full flex items-center justify-center">
                      <span className="text-cyan-400 font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Signature de messages</h4>
                      <p className="text-gray-400 text-sm">Chaque action est confirmée par une signature cryptographique via leur portefeuille.</p>
                    </div>
                  </motion.li>
                  
                  <motion.li 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 bg-gray-700/50 h-8 w-8 rounded-full flex items-center justify-center">
                      <span className="text-cyan-400 font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Communication chiffrée</h4>
                      <p className="text-gray-400 text-sm">Toutes les données sont chiffrées de bout en bout entre l'application et le portefeuille.</p>
                    </div>
                  </motion.li>
                  
                  <motion.li 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 bg-gray-700/50 h-8 w-8 rounded-full flex items-center justify-center">
                      <span className="text-cyan-400 font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Contrôle total</h4>
                      <p className="text-gray-400 text-sm">Les utilisateurs gardent toujours le contrôle total de leurs fonds et données.</p>
                    </div>
                  </motion.li>
                </ul>
                
                <motion.div 
                  className="mt-8 text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <a 
                    href="#" 
                    className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-300 inline-flex items-center gap-2"
                  >
                    <span>En savoir plus sur notre technologie</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Security;
