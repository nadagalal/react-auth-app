

import {
    createContext,
    useContext,
    useState,
    useEffect,
  } from "react";
  import { apiService } from "@/lib/axios-config";
  import { ENDPOINTS } from "@/lib/endpoints";
  
  export interface CurrentUser {
    _id: string;
    name: string;
    email: string;
  }
  
  interface AuthContextType {
    currentUser: CurrentUser | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (user: CurrentUser) => void;
    logout: () => void;
  }
  
  

  const AuthContext = createContext<AuthContextType | undefined>(undefined);

  export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
      fetchCurrentUser();
    }, []);
  
    const fetchCurrentUser = async () => {

      setIsLoading(true);
      console.log("fetchCurrentUser", ENDPOINTS.AUTH.ME)
      await apiService({
        method: "get",
        endpoint: ENDPOINTS.AUTH.ME,
        onSuccess: (data) => {
          setCurrentUser(data.user || data)
        },
        onError: (error) => {
          setCurrentUser(null);
          console.log("Not authenticated:", error.message);
        },
      });
  
      setIsLoading(false);
    };

    const login = (currentUser: CurrentUser) => {
      console.log("login", currentUser)
      setCurrentUser(currentUser)
    }

    const logout =  () => {
      setCurrentUser(null)
    }
  
   return(
    <AuthContext.Provider value={{ currentUser, isLoading, login, logout, isAuthenticated: !!currentUser }}>
      {children}
    </AuthContext.Provider>

   )
}
  


  export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
      throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
  }