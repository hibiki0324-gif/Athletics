import { useContext } from "react";
import { AuthContext } from "./AuthProvider";

function useAuth(){
    
    const context = useContext(AuthContext);

    if(context === undefined){
        throw new Error("useAuthはAuthProviderの内部で使用してください");
    }

    return context;
};

export default useAuth;