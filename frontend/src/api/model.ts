import apiClient from './api';

export interface FeatureWeight {
  name: string;
  weight: number;
  color: string;
}

export interface ModelInfoResponse {
  algorithm: string;
  dataset: string;
  r2: number;
  mae: number;
  rmse: number;
  features: FeatureWeight[];
  training_date: string;
  dataset_size: number;
  pipeline: Array<{
    step: string;
    title: string;
    desc: string;
  }>;
  logs: Array<{
    date: string;
    version: string;
    event: string;
  }>;
}

export const fetchModelInfo = async (): Promise<ModelInfoResponse> => {
  const response = await apiClient.get<ModelInfoResponse>('/model-info');
  return response.data;
};
