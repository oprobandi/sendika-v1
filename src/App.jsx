import { useState, useCallback } from 'react';
import GlobalCSS from './styles/global.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Ticker from './components/Ticker.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import TrustSection from './components/TrustSection.jsx';
import Wallets from './components/Wallets.jsx';
import Testimonials from './components/Testimonials.jsx';
import CTASection from './components/CTASection.jsx';
import Footer from './components/Footer.jsx';
import SignupModal from './components/modals/SignupModal.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';

// Screen routing: 'landing' → modal (signup) → 'dashboard'
export default function App() {
  const [screen,     setScreen]    = useState('landing');
  const [showModal,  setShowModal] = useState(false);
  const [prefillTag, setPrefill]   = useState('');
  const [user,       setUser]      = useState(null);

  const openSignup = useCallback((tag = '') => {
    setPrefill(tag);
    setShowModal(true);
  }, []);

  const handleDone = useCallback((userData) => {
    setUser(userData);
    setShowModal(false);
    setScreen('dashboard');
  }, []);

  const handleBack = useCallback(() => {
    setScreen('landing');
    setUser(null);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GlobalCSS }} />

      {screen === 'dashboard' && user ? (
        <Dashboard user={user} onBack={handleBack} />
      ) : (
        <div style={{ minHeight: '100vh' }}>
          <Nav onSignup={openSignup} />
          <Hero onSignup={openSignup} />
          <Ticker />
          <HowItWorks />
          <Features />
          <TrustSection />
          <Wallets />
          <Testimonials />
          <CTASection onSignup={openSignup} />
          <Footer />
        </div>
      )}

      {showModal && (
        <SignupModal
          prefillTag={prefillTag}
          onClose={() => setShowModal(false)}
          onDone={handleDone}
        />
      )}
    </>
  );
}
