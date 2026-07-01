import apiClient from './api';

export const fetchCountries = async (): Promise<string[]> => {
  const response = await apiClient.get<string[]>('/countries');
  return response.data;
};
