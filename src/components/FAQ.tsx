import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Qu'est-ce que Wallet Connect exactement ?",
      answer: "Wallet Connect est un protocole open source permettant aux applications décentralisées (dApps) de communiquer de manière sécurisée avec les portefeuilles de cryptomonnaies mobiles et de bureau. Il établit une connexion chiffrée entre l'application et le portefeuille de l'utilisateur pour effectuer des transactions et interagir avec la blockchain."
    },
    {
      question: "Comment fonctionne la connexion d'un portefeuille à un site web ?",
      answer: "La connexion se fait en quelques étapes simples : l'utilisateur clique sur le bouton \"Connecter Wallet\" sur le site web, sélectionne son portefeuille préféré, puis approuve la connexion dans son application de portefeuille. Une fois connecté, l'utilisateur peut interagir avec les fonctionnalités blockchain du site web tout en gardant ses clés privées sécurisées dans son portefeuille."
    },
    {
      question: "Est-ce que mes clés privées sont en sécurité lorsque j'utilise Wallet Connect ?",
      answer: "Absolument. Wallet Connect utilise un système de connexion pair-à-pair chiffré où vos clés privées ne quittent jamais votre portefeuille. Le site web ou l'application ne reçoit jamais vos clés privées, mais seulement les signatures cryptographiques de vos transactions ou messages approuvés, garantissant ainsi un niveau de sécurité optimal."
    },
    {
      question: "Quels portefeuilles sont compatibles avec cette solution ?",
      answer: "Notre intégration Wallet Connect est compatible avec plus de 100 portefeuilles différents, incluant les plus populaires comme MetaMask, Trust Wallet, Coinbase Wallet, Ledger, Rainbow, et bien d'autres. Cela permet à pratiquement tous les utilisateurs de cryptomonnaies de se connecter facilement à votre plateforme."
    },
    {
      question: "Comment puis-je intégrer Wallet Connect à mon site web ?",
      answer: "L'intégration de Wallet Connect à votre site web est simple grâce à notre SDK et notre API. Notre documentation fournit des guides étape par étape pour les développeurs, avec des exemples de code pour React, Vue.js, et d'autres frameworks. Nous offrons également un support technique pour vous aider tout au long du processus d'intégration."
    },
    {
      question: "Quelles blockchains sont supportées par cette intégration ?",
      answer: "Notre intégration Wallet Connect supporte une large gamme de blockchains, notamment Ethereum, Polygon, Binance Smart Chain, Arbitrum, Optimism, Avalanche, et toutes les autres chaînes compatibles EVM (Ethereum Virtual Machine). Des intégrations pour d'autres écosystèmes comme Solana et Polkadot sont également disponibles."
    }
  ];

  const toggleQuestion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-900/60">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Questions <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">fréquentes</span>
            </h2>
            <p className="text-gray-300">
              Trouvez rapidement des réponses aux questions les plus courantes sur notre intégration Wallet Connect
            </p>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-gray-800/40 backdrop-blur-sm rounded-xl overflow-hidden"
              >
                <button
                  className="w-full text-left p-6 flex justify-between items-center"
                  onClick={() => toggleQuestion(index)}
                >
                  <h3 className="font-semibold text-lg pr-8">{faq.question}</h3>
                  <div className="flex-shrink-0">
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-300 border-t border-gray-700/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300 mb-6">Vous avez d'autres questions ?</p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contactez notre équipe
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
