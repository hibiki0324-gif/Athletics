import { createContext, useEffect, useState, type ReactNode } from "react";
import type { AuthContextValue } from "../types/context";
import { API_BASE_URL } from "../utils/api";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function AuthProvider({children}:{children:ReactNode}){

    const [isLoggedIn,setIsLoggedIn] = useState<boolean>(false);
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [loginId, setLoginId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(()=>{

        const checkLoginStatus = async()=>{
                try{
                    const response = 
                        await fetch(`${API_BASE_URL}/auth/me`, {
                            credentials: "include",
                    });

                    if(!response.ok){
                        throw new Error("未ログイン");
                    }

                    const loginData = await response.json();
                    setIsLoggedIn(true);
                    setIsAdmin(loginData.is_admin);
                    setLoginId(loginData.login_id);
                } catch {
                    setIsLoggedIn(false);
                    setIsAdmin(false);
                    setLoginId(null);
                } finally{
                    setIsLoading(false);
                }
        };

        checkLoginStatus();
    },[])

    const login = (loginId: string, isAdmin: boolean) => {
        setIsLoggedIn(true);
        setIsAdmin(isAdmin);
        setLoginId(loginId);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setIsAdmin(false);
        setLoginId(null);
    };

    return(
        <AuthContext.Provider
            value={{ isLoggedIn, isAdmin, loginId, isLoading, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
};

export { AuthContext, AuthProvider };