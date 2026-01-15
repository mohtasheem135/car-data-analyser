const BASE_URL = "http://127.0.0.1:8000";
const API_V1 = `${BASE_URL}/api/v1`;

export const endpoints = {
  cars: {
    list: `${API_V1}/cars`,
    details: (id: string) => `${API_V1}/cars/${id}`,
    filters: `${API_V1}/cars/filters`,
  },

  scraper: {
    status: `${API_V1}/scraper/status`,
    history: `${API_V1}/scraper/history`,
    jobDetails: (id: string) => `${API_V1}/scraper/history/${id}`,
    run: `${API_V1}/scraper/run`,
  },
};
