import apiClient from './api';

export interface PredictPayload {
  country: string;
  life_expectancy: number;
  expected_years_schooling: number;
  mean_years_schooling: number;
  gni_per_capita: number;
  model?: string;
}

export interface PredictResponse {
  hdi: number;
  life_expectancy_index: number;
  education_index: number;
  income_index: number;
  category: 'Very High' | 'High' | 'Medium' | 'Low';
  confidence: number;
  timestamp: string;
  model_name: string;
  rmse: number;
  mae: number;
  r2: number;
  processing_time_ms: number;
}

export const submitPrediction = async (payload: PredictPayload): Promise<PredictResponse> => {
  const response = await apiClient.post<PredictResponse>('/predict', payload);
  return response.data;
};
