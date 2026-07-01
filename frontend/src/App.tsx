import React, { useState } from 'react';
import { AppProvider, useAppContext } from './hooks/useAppContext';
import { Background } from './components/layout/Background';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Loader } from './components/layout/Loader';
import { Home } from './pages/Home';
import { Predict } from './pages/Predict';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { ModelInfo } from './pages/ModelInfo';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';

const AppContent: React.FC = () => {
  const { activePage } = useAppContext();
  const [hasLoaded, setHasLoaded] = useState<boolean>(false);

  // Render active page component
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home key="home" />;
      case 'predict':
        return <Predict key="predict" />;
      case 'dashboard':
        return <Dashboard key="dashboard" />;
      case 'history':
        return <History key="history" />;
      case 'model-info':
        return <ModelInfo key="model-info" />;
      case 'about':
        return <About key="about" />;
      default:
        return <NotFound key="not-found" />;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!hasLoaded && (
          <Loader key="app-loader" onComplete={() => setHasLoaded(true)} />
        )}
      </AnimatePresence>

      {hasLoaded && (
        <div className="relative min-h-screen flex flex-col overflow-x-hidden">
          {/* Layered custom background grid & lights */}
          <Background />

          {/* Floating glass navbar */}
          <Header />

          {/* Animating transition page wrapper */}
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Footer */}
          <Footer />

          {/* Hot Toast Floating Notifications */}
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              duration: 4000,
              className: 'glass-panel text-slate-800 dark:text-white',
            }}
          />
        </div>
      )}
    </>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
