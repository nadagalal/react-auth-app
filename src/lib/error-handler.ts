import { AxiosError } from "axios";

export interface ParsedError {
  message: string;
  type: "client" | "server" | "network";
  statusCode?: number;
  details?: any;
}


export const parseApiError = (error: any): ParsedError => {
  if (error instanceof AxiosError) {
    if (error.response) {
      const statusCode = error.response.status;
      const serverMessage = error.response.data?.message;
      const serverError = error.response.data?.error;
      
      console.log("message",getServerErrorMessage(statusCode, serverMessage, serverError) )
      return {
        type: "server",
        statusCode,
        message: getServerErrorMessage(statusCode, serverMessage, serverError),
        details: error.response.data,
      };
    }
    
    if (error.request) {
      return {
        type: "network",
        message: "Unable to connect to the server. Please check your internet connection and try again.",
      };
    }
  }
  
  return {
    type: "client",
    message: error?.message || "An unexpected error occurred. Please try again.",
  };
};


const getServerErrorMessage = (
  statusCode: number,
  serverMessage?: string,
  serverError?: string
): string => {
  if (serverMessage && serverMessage !== "undefined") {
    return serverMessage;
  }
  
  if (serverError && serverError !== "undefined") {
    return serverError;
  }

  switch (statusCode) {
    case 400:
      return "Invalid request. Please check your input and try again.";
    case 401:
      return "Invalid email or password. Please try again.";
    case 403:
      return "You don't have permission to perform this action.";
    case 404:
      return "The requested resource was not found.";
    case 409:
      return "This resource already exists.";
    case 422:
      return "The provided data is invalid. Please check your input.";
    case 429:
      return "Too many requests. Please wait a moment and try again.";
    case 500:
      return "Server error. Please try again later.";
    case 502:
      return "Bad gateway. The server is temporarily unavailable.";
    case 503:
      return "Service unavailable. Please try again later.";
    case 504:
      return "Gateway timeout. The server took too long to respond.";
    default:
      if (statusCode >= 500) {
        return "Server error. Please try again later.";
      }
      return "An error occurred. Please try again.";
  }
};


export const formatValidationErrors = (errors: any): string => {
  if (!errors) return "";
  
  if (Array.isArray(errors)) {
    return errors.map(err => err.message || err).join(", ");
  }
  
  if (typeof errors === "object") {
    return Object.entries(errors)
      .map(([field, message]) => `${field}: ${message}`)
      .join(", ");
  }
  
  return String(errors);
};

