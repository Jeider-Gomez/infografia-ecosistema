
import React from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import EcosystemsSection from './components/EcosystemsSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans bg-gradient-to-br from-indigo-400 to-purple-600 min-h-screen p-2 sm:p-5">
      <div className="container max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <Header />
        <Intro />
        <EcosystemsSection />
        <Footer />
      </div>
    </div>
  );
};

export default App;
