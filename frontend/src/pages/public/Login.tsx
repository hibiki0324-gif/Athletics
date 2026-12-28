import { useState } from "react";
import Footer from "../../components/layout/Footer";
import LoginForm from "../../components/login/LoginForm";
import Title from "../../components/login/Title";
import useAuth from "../../context/useAuth";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../utils/api";

function Login() {

    //ログインフォームの入力値を送信ボタンでAPIへ送信
    const [userId, setUserId] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const {login} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        //送信用データ雛形
        const loginData = {
            login_id: userId,
            password: password
        }

        const loginPost = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/auth/login`, {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(loginData)
                });

                if (!res.ok) {
                    throw new Error("ログインに失敗しました。");
                }

                const resData = await res.json();
                login(resData.login_id,resData.is_admin);
                navigate(resData.is_admin ? "/admin" : "/");

            } catch (error) {
                alert(error)
            }
        }
        loginPost();
    }

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-1">
                <Title />
                <LoginForm
                    userId={userId}
                    setUserId={setUserId}
                    password={password}
                    setPassword={setPassword}
                    onSubmit={handleSubmit}
                />
            </main>
            <Footer />
        </div>
    )
};

export default Login;