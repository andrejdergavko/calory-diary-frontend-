import axios from 'axios';

const apiClient = axios.create({
  baseURL:
    process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://153.80.245.164:3000/api',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// // можно установить interceptors, если нужно добавлять токены/обрабатывать ошибки
// apiClient.interceptors.request.use((config) => {
//   // например, вставить access token
//   const token = getToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default apiClient;
