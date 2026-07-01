import React, { createContext, useContext, useState, useEffect } from 'react';
import { type ModelType } from '../utils/hdiCalc';

export interface HistoryItem {
  id: string;
  timestamp: string;
  countryName: string;
  countryCode: string;
  lifeExpectancy: number;
  expectedSchooling: number;
  meanSchooling: number;
  gniPerCapita: number;
  hdi: number;
  category: string;
  model: ModelType;
  modelLabel: string;
}

export type PageId = 'home' | 'predict' | 'dashboard' | 'history' | 'model-info' | 'about';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  history: HistoryItem[];
  addHistoryItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialHistory: HistoryItem[] = [
  {
    id: 'hist-1',
    timestamp: new Date(Date.now() - 3600000 * 24 * 3).toLocaleString(), // 3 days ago
    countryName: 'India',
    countryCode: 'IN',
    lifeExpectancy: 67.2,
    expectedSchooling: 11.9,
    meanSchooling: 6.7,
    gniPerCapita: 6590,
    hdi: 0.633,
    category: 'Medium',
    model: 'mathematical',
    modelLabel: 'Official Mathematical Model',
  },
  {
    id: 'hist-2',
    timestamp: new Date(Date.now() - 3600000 * 24 * 2).toLocaleString(), // 2 days ago
    countryName: 'Norway',
    countryCode: 'NO',
    lifeExpectancy: 83.2,
    expectedSchooling: 18.2,
    meanSchooling: 13.0,
    gniPerCapita: 66140,
    hdi: 0.961,
    category: 'Very High',
    model: 'neural_network',
    modelLabel: 'Multi-Layer Perceptron (PyTorch)',
  },
  {
    id: 'hist-3',
    timestamp: new Date(Date.now() - 3600000 * 12).toLocaleString(), // 12 hours ago
    countryName: 'Brazil',
    countryCode: 'BR',
    lifeExpectancy: 72.8,
    expectedSchooling: 15.6,
    meanSchooling: 8.1,
    gniPerCapita: 14370,
    hdi: 0.751,
    category: 'High',
    model: 'gradient_boosting',
    modelLabel: 'XGBoost / LightGBM Ensemble',
  },
  {
    id: 'hist-4',
    timestamp: new Date(Date.now() - 3600000 * 2).toLocaleString(), // 2 hours ago
    countryName: 'Niger',
    countryCode: 'NE',
    lifeExpectancy: 61.6,
    expectedSchooling: 7.0,
    meanSchooling: 2.1,
    gniPerCapita: 1240,
    hdi: 0.400,
    category: 'Low',
    model: 'random_forest',
    modelLabel: 'Random Forest Regressor',
  },
  {
    id: 'hist-5',
    timestamp: new Date(Date.now() - 3600000 * 0.5).toLocaleString(), // 30 mins ago
    countryName: 'United States',
    countryCode: 'US',
    lifeExpectancy: 77.2,
    expectedSchooling: 16.3,
    meanSchooling: 13.7,
    gniPerCapita: 64765,
    hdi: 0.925,
    category: 'Very High',
    model: 'neural_network',
    modelLabel: 'Multi-Layer Perceptron (PyTorch)',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('hdi-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // Default to dark mode for the premium aesthetic
    return 'dark';
  });

  const [activePage, setActivePage] = useState<PageId>('home');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('hdi-history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return initialHistory;
  });

  useEffect(() => {
    localStorage.setItem('hdi-theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('hdi-history', JSON.stringify(history));
  }, [history]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: `hist-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
    };
    setHistory((prev) => [newItem, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        activePage,
        setActivePage,
        sidebarOpen,
        setSidebarOpen,
        history,
        addHistoryItem,
        clearHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
