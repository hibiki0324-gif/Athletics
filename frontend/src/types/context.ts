
export type AuthContextValue = {
    isLoggedIn: boolean;
    isAdmin: boolean;
    loginId: string | null;
    isLoading: boolean;
    login: (loginId: string, isAdmin: boolean) => void;
    logout: () => void;
};