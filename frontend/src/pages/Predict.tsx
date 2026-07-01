import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { countries } from '../data/countries';
import { submitPrediction } from '../api/prediction';
import { fetchCountries } from '../api/countries';
import type { ModelType, PredictionResult } from '../utils/hdiCalc';
import { GlassCard } from '../components/GlassCard';
import { ProgressRing } from '../components/ProgressRing';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  RefreshCw, 
  ChevronRight, 
  Heart, 
  BookOpen, 
  DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Predict: React.FC = () => {
  const { addHistoryItem } = useAppContext();

  // API state
  const [apiCountries, setApiCountries] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>('IN');

  // Input states
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(67.2);
  const [expectedSchooling, setExpectedSchooling] = useState<number>(11.9);
  const [meanSchooling, setMeanSchooling] = useState<number>(6.7);
  const [gniPerCapita, setGniPerCapita] = useState<number>(6590);
  const [selectedModel, setSelectedModel] = useState<ModelType>('mathematical');

  // Prediction output
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  // 1. Fetch countries on mount
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const list = await fetchCountries();
        setApiCountries(list);
      } catch (err) {
        console.error('Failed to load countries from backend, falling back to presets.', err);
        // Default fallback list
        setApiCountries(countries.map(c => c.label.split(' ')[0]));
        toast.error('ML Backend offline. Displaying local country presets.', {
          id: 'backend-offline-toast',
          style: { borderRadius: '16px', background: '#EF4444', color: '#FFF' }
        });
      }
    };
    loadCountries();
  }, []);

  // 2. Sync inputs when country preset changes
  useEffect(() => {
    const c = countries.find((item) => item.value === selectedCountry || item.label.toLowerCase().includes(selectedCountry.toLowerCase()));
    if (c) {
      setLifeExpectancy(c.lifeExpectancy);
      setExpectedSchooling(c.expectedSchooling);
      setMeanSchooling(c.meanSchooling);
      setGniPerCapita(c.gniPerCapita);
    }
  }, [selectedCountry]);

  // 3. Initial prediction load on page mount
  useEffect(() => {
    const triggerInitialPrediction = async () => {
      try {
        const activeCountryName = countries.find(c => c.value === selectedCountry)?.label.split(' ')[0] || selectedCountry;
        const result = await submitPrediction({
          country: activeCountryName,
          life_expectancy: lifeExpectancy,
          expected_years_schooling: expectedSchooling,
          mean_years_schooling: meanSchooling,
          gni_per_capita: gniPerCapita,
          model: selectedModel
        });
        setPrediction({
          hdi: result.hdi,
          lifeExpectancyIndex: result.life_expectancy_index,
          educationIndex: result.education_index,
          incomeIndex: result.income_index,
          category: result.category,
          confidence: result.confidence || 95.0,
          rmse: result.rmse,
          mae: result.mae,
          r2: result.r2,
          processingTimeMs: result.processing_time_ms,
          modelLabel: result.model_name
        });
      } catch (err) {
        console.error('Initial prediction query failed.', err);
      }
    };
    triggerInitialPrediction();
  }, []);

  const handleInference = async () => {
    setIsCalculating(true);
    const activeCountryName = countries.find(c => c.value === selectedCountry)?.label.split(' ')[0] || selectedCountry || 'Simulated Profile';
    
    try {
      const result = await submitPrediction({
        country: activeCountryName,
        life_expectancy: lifeExpectancy,
        expected_years_schooling: expectedSchooling,
        mean_years_schooling: meanSchooling,
        gni_per_capita: gniPerCapita,
        model: selectedModel
      });

      setPrediction({
        hdi: result.hdi,
        lifeExpectancyIndex: result.life_expectancy_index,
        educationIndex: result.education_index,
        incomeIndex: result.income_index,
        category: result.category,
        confidence: result.confidence || 95.0,
        rmse: result.rmse,
        mae: result.mae,
        r2: result.r2,
        processingTimeMs: result.processing_time_ms,
        modelLabel: result.model_name
      });

      // Save prediction to global history context
      addHistoryItem({
        countryName: activeCountryName,
        countryCode: selectedCountry || 'XX',
        lifeExpectancy,
        expectedSchooling,
        meanSchooling,
        gniPerCapita,
        hdi: result.hdi,
        category: result.category,
        model: selectedModel,
        modelLabel: result.model_name
      });

      toast.success(`Inference Complete: HDI ${result.hdi.toFixed(3)} (${result.category})`, {
        style: {
          borderRadius: '16px',
          background: '#0F172A',
          color: '#F8FAFC',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        iconTheme: {
          primary: '#10B981',
          secondary: '#FFF',
        },
      });
    } catch (err) {
      console.error(err);
      toast.error('Prediction failed. Ensure Flask API is running at localhost:5000.', {
        style: {
          borderRadius: '16px',
          background: '#EF4444',
          color: '#FFF',
        },
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const handleResetInputs = () => {
    setSelectedCountry('IN');
    setSelectedModel('mathematical');
    toast.dismiss();
    toast('Inputs reset to default configuration presets.', {
      icon: '🔄',
      style: {
        borderRadius: '16px',
        background: '#1F2937',
        color: '#FFF',
      },
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8">
      {/* Page Title */}
      <div className="text-left space-y-2 mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Socioeconomic Predictor
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Simulate national socioeconomic adjustments and execute regression analyses against our ML engines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Parameters Form */}
        <div className="lg:col-span-7 space-y-6">
          <GlassCard className="text-left space-y-6">
            
            {/* Header section with Reset */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/10">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-500 animate-pulse" /> Dimension Modifiers
              </h2>
              <button
                onClick={handleResetInputs}
                className="text-xs font-semibold text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Preset
              </button>
            </div>

            {/* Country Preset Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Preset Country Profile
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl glass-input outline-none text-slate-800 dark:text-white font-medium"
              >
                <option value="" disabled className="dark:bg-slate-900 text-slate-400">
                  Select a country preset...
                </option>
                {apiCountries.map((name) => {
                  const local = countries.find((c) => c.label.toLowerCase().includes(name.toLowerCase()));
                  const optionValue = local ? local.value : name;
                  const optionLabel = local ? local.label : name;
                  return (
                    <option key={name} value={optionValue} className="dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                      {optionLabel}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* SLIDERS LIST */}
            <div className="space-y-6">
              
              {/* Slider 1: Life Expectancy */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-500" /> Life Expectancy at Birth
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/10">
                    {lifeExpectancy.toFixed(1)} yrs
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="85"
                  step="0.1"
                  value={lifeExpectancy}
                  onChange={(e) => {
                    setLifeExpectancy(parseFloat(e.target.value));
                    setSelectedCountry(''); // Dereference preset
                  }}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Min: 20 years</span>
                  <span>Max: 85 years</span>
                </div>
              </div>

              {/* Slider 2: Expected Schooling */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Expected Years of Schooling
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/10">
                    {expectedSchooling.toFixed(1)} yrs
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="18"
                  step="0.1"
                  value={expectedSchooling}
                  onChange={(e) => {
                    setExpectedSchooling(parseFloat(e.target.value));
                    setSelectedCountry('');
                  }}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Min: 0 years</span>
                  <span>Max: 18 years</span>
                </div>
              </div>

              {/* Slider 3: Mean Schooling */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-purple-500" /> Mean Years of Schooling
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/10">
                    {meanSchooling.toFixed(1)} yrs
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.1"
                  value={meanSchooling}
                  onChange={(e) => {
                    setMeanSchooling(parseFloat(e.target.value));
                    setSelectedCountry('');
                  }}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Min: 0 years</span>
                  <span>Max: 15 years</span>
                </div>
              </div>

              {/* Slider 4: GNI per Capita */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> GNI per Capita (PPP $)
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/10">
                    ${gniPerCapita.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="75000"
                  step="10"
                  value={gniPerCapita}
                  onChange={(e) => {
                    setGniPerCapita(parseInt(e.target.value));
                    setSelectedCountry('');
                  }}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Min: $100</span>
                  <span>Max: $75,000 (Log scale normalization)</span>
                </div>
              </div>

            </div>

            {/* Model Selection Group */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Predictive Regression Model
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'mathematical', label: 'Math Formula' },
                  { id: 'random_forest', label: 'Random Forest' },
                  { id: 'gradient_boosting', label: 'XGBoost' },
                  { id: 'neural_network', label: 'MLP Net' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(m.id as ModelType)}
                    className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all duration-200 ${
                      selectedModel === m.id
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/10'
                        : 'border-slate-200/10 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Execution Trigger */}
            <button
              onClick={handleInference}
              disabled={isCalculating}
              className="w-full mt-4 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 active:scale-[0.99] hover:scale-[1.01] transition-all disabled:opacity-50"
            >
              {isCalculating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" /> Executing ML Inference...
                </>
              ) : (
                <>
                  Compute Predicted HDI <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>

          </GlassCard>
        </div>

        {/* Right Side: Live Results */}
        <div className="lg:col-span-5 h-full">
          <GlassCard className="h-full relative overflow-hidden flex flex-col items-center justify-between min-h-[580px] p-8">
            
            {/* Live Indicator Dot */}
            <div className="w-full flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Inference Matrix
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Engine Live
              </span>
            </div>

            {/* Simulated Shimmer / Ring Loading state */}
            <AnimatePresence mode="wait">
              {isCalculating ? (
                <div key="loading" className="flex-1 flex flex-col items-center justify-center space-y-6 py-12 w-full">
                  <div className="relative w-40 h-40 rounded-full border-4 border-slate-200/25 dark:border-slate-800/40 border-t-blue-500 dark:border-t-blue-400 animate-spin" />
                  <div className="space-y-2 text-center w-full">
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2 mx-auto animate-pulse" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3 mx-auto animate-pulse" />
                  </div>
                </div>
              ) : prediction ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex-grow flex flex-col items-center justify-center w-full space-y-8 py-4"
                >
                  {/* Gauge */}
                  <ProgressRing value={prediction.hdi} size={190} strokeWidth={15} />

                  {/* Sub-Indices bar breakdown */}
                  <div className="w-full space-y-3.5 pt-4 text-left border-t border-slate-200/10">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Normalized Sub-Indices
                    </h3>
                    
                    {/* Index 1: Life Expectancy Index */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600 dark:text-slate-300">Life Expectancy Index (LEI)</span>
                        <span className="text-slate-900 dark:text-white font-bold">{prediction.lifeExpectancyIndex.toFixed(3)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-rose-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${prediction.lifeExpectancyIndex * 100}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>

                    {/* Index 2: Education Index */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600 dark:text-slate-300">Education Index (EI)</span>
                        <span className="text-slate-900 dark:text-white font-bold">{prediction.educationIndex.toFixed(3)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-indigo-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${prediction.educationIndex * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                        />
                      </div>
                    </div>

                    {/* Index 3: Income Index */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600 dark:text-slate-300">Income Index (II)</span>
                        <span className="text-slate-900 dark:text-white font-bold">{prediction.incomeIndex.toFixed(3)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${prediction.incomeIndex * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Operational Metrics metadata */}
                  <div className="w-full grid grid-cols-2 gap-3.5 pt-4 border-t border-slate-200/10 text-left">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider block">
                        Engine Architecture
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {prediction.modelLabel}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider block">
                        Confidence Boundary
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                        {prediction.confidence}% <span className="text-[10px] text-slate-400">c.i.</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider block">
                        Inference Speed
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                        {prediction.processingTimeMs} ms
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider block">
                        Mean Absolute Error
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                        {prediction.mae.toFixed(4)}
                      </span>
                    </div>
                  </div>

                </motion.div>
              ) : null}
            </AnimatePresence>

          </GlassCard>
        </div>

      </div>
    </div>
  );
};
export default Predict;
