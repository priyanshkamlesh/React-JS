import axios from "axios";

const instance = axios.create({
  baseURL: 'https://api.themoviedb.org/3'
});

// ✅ Add request interceptor
instance.interceptors.request.use(
  (config) => {
    const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZTIxYTNkNGFlN2EzN2I4NDdlNjUwODEwNDFiMDkxNyIsIm5iZiI6MTc1OTg0NDg3NC42NTkwMDAyLCJzdWIiOiI2OGU1MWEwYWFlZGM4OGM5MjMzNmYxOGIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.etxxlUtn0623PftH_H9zFisgsp3SoJK_W6R1gF0_PW4'; 

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;