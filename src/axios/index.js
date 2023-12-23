import axios from "axios";

// const environment = "dev";
const environment = "prod";

export const apiUrl =
  environment === "dev"
    ? "http://localhost:5000/"
    : "https://bestbosses-backend-1831f6420b27.herokuapp.com/";

export const axiosInstance = axios.create({
  //   baseURL: "https://riwa-backend-7a251027bbd5.herokuapp.com/",
  baseURL: apiUrl,
});

axiosInstance.interceptors.request.use(
  function (config) {
    const Info = localStorage.getItem("info");
    if (Info) {
      config.headers["Authorization"] = "Bearer " + JSON.parse(Info)?.token;
    }
    return config;
  },
  function (err) {
    return Promise.reject(err);
  }
);
axiosInstance.interceptors.response.use(
  function (config) {
    return config;
  },
  function (err) {
    if (err.response.status === 401) {
      window.location.href = "/";
      return Promise.reject(err);
    }
  }
);
