import apiClient from './api';

export interface AnalyticsSummary {
  average_hdi: number;
  highest_hdi: number;
  highest_country: string;
  lowest_hdi: number;
  lowest_country: string;
  total_predictions: number;
  trend_data: Array<{
    name: string;
    hdi: number;
    country: string;
  }>;
  radar_data: Array<{
    subject: string;
    A: number;
    fullMark: number;
  }>;
  scatter_data: Array<{
    x: number;
    y: number;
    z: number;
    name: string;
    hdi: number;
  }>;
  bar_data: Array<{
    name: string;
    count: number;
    fill: string;
  }>;
}

export const fetchAnalytics = async (): Promise<AnalyticsSummary> => {
  const response = await apiClient.get<AnalyticsSummary>('/analytics');
  return response.data;
};
