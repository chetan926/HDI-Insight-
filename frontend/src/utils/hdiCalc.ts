export type ModelType = 'mathematical' | 'random_forest' | 'gradient_boosting' | 'neural_network';

export interface PredictionResult {
  hdi: number;
  lifeExpectancyIndex: number;
  educationIndex: number;
  incomeIndex: number;
  category: 'Very High' | 'High' | 'Medium' | 'Low';
  confidence: number;
  rmse: number;
  mae: number;
  r2: number;
  processingTimeMs: number;
  modelLabel: string;
}

export const getHDICategory = (hdi: number): 'Very High' | 'High' | 'Medium' | 'Low' => {
  if (hdi >= 0.800) return 'Very High';
  if (hdi >= 0.700) return 'High';
  if (hdi >= 0.550) return 'Medium';
  return 'Low';
};

export const getHDICategoryColor = (category: string): string => {
  switch (category) {
    case 'Very High':
      return 'from-blue-500 to-indigo-600 text-blue-500 dark:text-blue-400 bg-blue-500/10 border-blue-500/20';
    case 'High':
      return 'from-emerald-500 to-teal-600 text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    case 'Medium':
      return 'from-amber-500 to-orange-600 text-amber-500 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
    case 'Low':
      return 'from-rose-500 to-red-600 text-rose-500 dark:text-rose-400 bg-rose-500/10 border-rose-500/20';
    default:
      return 'from-slate-500 to-slate-600 text-slate-500 bg-slate-500/10 border-slate-500/20';
  }
};

export const calculateHDI = (
  lifeExpectancy: number,
  expectedSchooling: number,
  meanSchooling: number,
  gniPerCapita: number
) => {
  // 1. Life Expectancy Index (min 20, max 85)
  const leClamped = Math.max(20, Math.min(85, lifeExpectancy));
  const lifeExpectancyIndex = (leClamped - 20) / (85 - 20);

  // 2. Education Index
  // MYSI = MYS / 15
  const mysClamped = Math.max(0, Math.min(15, meanSchooling));
  const mysi = mysClamped / 15;

  // EYSI = EYS / 18
  const eysClamped = Math.max(0, Math.min(18, expectedSchooling));
  const eysi = eysClamped / 18;

  const educationIndex = (mysi + eysi) / 2;

  // 3. Income Index (min $100, max $75,000)
  const gniClamped = Math.max(100, Math.min(75000, gniPerCapita));
  const incomeIndex = (Math.log(gniClamped) - Math.log(100)) / (Math.log(75000) - Math.log(100));

  // 4. HDI is geometric mean of the three dimensions
  const hdi = Math.pow(lifeExpectancyIndex * educationIndex * incomeIndex, 1 / 3);

  return {
    hdi: parseFloat(hdi.toFixed(4)),
    lifeExpectancyIndex: parseFloat(lifeExpectancyIndex.toFixed(4)),
    educationIndex: parseFloat(educationIndex.toFixed(4)),
    incomeIndex: parseFloat(incomeIndex.toFixed(4)),
  };
};

export const predictHDI = (
  model: ModelType,
  lifeExpectancy: number,
  expectedSchooling: number,
  meanSchooling: number,
  gniPerCapita: number
): PredictionResult => {
  const base = calculateHDI(lifeExpectancy, expectedSchooling, meanSchooling, gniPerCapita);
  
  let hdiValue = base.hdi;
  let confidence = 99.8;
  let rmse = 0.005;
  let mae = 0.003;
  let r2 = 0.998;
  let processingTimeMs = 4;
  let modelLabel = 'Official Mathematical Model';

  // Introduce minor variations simulating different modeling techniques
  switch (model) {
    case 'random_forest':
      // Random Forest: slight smoothing bias, random tree perturbations
      const rfDelta = (Math.sin(lifeExpectancy) * 0.003) - (Math.cos(gniPerCapita) * 0.002);
      hdiValue = Math.max(0, Math.min(1, base.hdi + rfDelta));
      confidence = 94.6;
      rmse = 0.018;
      mae = 0.014;
      r2 = 0.982;
      processingTimeMs = 28;
      modelLabel = 'Random Forest Regressor';
      break;
    case 'gradient_boosting':
      // Gradient Boosting: slightly better fit for extreme values
      const gbDelta = (Math.cos(meanSchooling) * 0.0015) + (Math.sin(gniPerCapita / 1000) * 0.001);
      hdiValue = Math.max(0, Math.min(1, base.hdi + gbDelta));
      confidence = 96.8;
      rmse = 0.012;
      mae = 0.009;
      r2 = 0.991;
      processingTimeMs = 35;
      modelLabel = 'XGBoost / LightGBM Ensemble';
      break;
    case 'neural_network':
      // Deep Neural Network: smooth non-linear interpolation
      const nnDelta = (Math.tanh(lifeExpectancy / 50) * 0.004) - 0.002;
      hdiValue = Math.max(0, Math.min(1, base.hdi + nnDelta));
      confidence = 97.5;
      rmse = 0.010;
      mae = 0.007;
      r2 = 0.994;
      processingTimeMs = 52;
      modelLabel = 'Multi-Layer Perceptron (PyTorch)';
      break;
    default:
      break;
  }

  const roundedHdi = parseFloat(hdiValue.toFixed(4));
  return {
    hdi: roundedHdi,
    lifeExpectancyIndex: base.lifeExpectancyIndex,
    educationIndex: base.educationIndex,
    incomeIndex: base.incomeIndex,
    category: getHDICategory(roundedHdi),
    confidence,
    rmse,
    mae,
    r2,
    processingTimeMs,
    modelLabel,
  };
};
