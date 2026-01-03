// CRIA AS INSTANCIAS DO AXIOS
import axios from 'axios';
// import { Bus } from '@/plugins/bus.js'
// import { url } from '@/static/web.json'

const url = 'https://rickandmortyapi.com/api';
const createApiInstance = (baseURL) => {
  const instance = axios.create({
    baseURL: baseURL,
    headers: {
      'Accept': 'application/json',
      'Content': 'application/json'
    },
    modulo: 3
  });
  return instance;
};

const https = createApiInstance(url);

export { https };
