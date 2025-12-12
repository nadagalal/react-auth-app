
import axios, { type AxiosInstance,  type AxiosResponse, type InternalAxiosRequestConfig, AxiosError } from "axios";
import { parseApiError, type ParsedError } from "./error-handler";

const BASE_URL = 'http://localhost:3000'

const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  withCredentials: true
});

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {

      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const parsedError = parseApiError(error);
    
    return Promise.reject(parsedError);
  }
);
  

export const AXIOS_METHODS: Record<string,Method> = {
    POST: 'post',
    GET: 'get',
    PUT: "put",
    DELETE: "delete"
}
type Method = "get" | "post" | "put" | "delete";

interface ApiServiceOptions<T = any> {
  method: Method;
  endpoint: string;
  data?: T;
  onSuccess?: (data: any) => void;
  onError?: (error: ParsedError) => void;
}

export const apiService = async <T = any>({
    method,
    endpoint,
    data,
    onSuccess,
    onError,
  }: ApiServiceOptions<T>): Promise<any> => {
    try {
      const response: AxiosResponse = await axiosInstance({
        method,
        url: endpoint,
        data,
      });
      onSuccess?.(response.data);
      return response.data;
    } catch (error: any) {
      // Error is already parsed by the response interceptor
      const parsedError: ParsedError = error as ParsedError;
      console.log("parsed error", parsedError)
      onError?.(parsedError);
      throw parsedError; // Re-throw to allow caller to handle if needed
    }
  };

  export default axiosInstance;
