import axios from "axios";

const api = axios.create({
  baseURL: "https://my-json-server.typicode.com/Sifat-devs/db-desafio-frontend",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
