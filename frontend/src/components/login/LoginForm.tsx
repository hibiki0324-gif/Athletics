import { Link } from "react-router-dom";

type LoginFormProps = {
    userId:string,
    setUserId:(value:string)=>void,
    password:string,
    setPassword:(value:string)=>void
    onSubmit:(e: React.SubmitEvent<HTMLFormElement>)=>void
}

function LoginForm({userId,setUserId,password,setPassword,onSubmit}:LoginFormProps){
    return(
        <div className="w-full max-w-4xl mx-auto px-6 sm:px-16 md:px-30">
            <form 
                className="flex flex-col gap-6"
                onSubmit={onSubmit}
            >
                <div className="w-full">
                    <label htmlFor="userId" className="block mb-2 text-xl font-bold text-slate-900">
                        ユーザーID
                    </label>
                    <input
                        className="w-full px-4 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-700"
                        id="userId"
                        type="text"
                        value={userId}
                        onChange={(e)=>setUserId(e.target.value)}
                        required
                    />
                </div>
                <div className="w-full">
                    <label htmlFor="password" className="block mb-2 text-xl font-bold text-slate-900">
                        パスワード
                    </label>
                    <input
                        className="w-full px-4 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-700"
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="flex flex-wrap justify-center gap-4 pt-[20px]">
                    <button
                        className="w-40 sm:w-60 py-4 text-xl font-bold text-white bg-red-500 rounded-md transition-colors hover:bg-red-700"
                        type="submit"
                    >
                        送信
                    </button>
                    <Link to="/"
                        className="text-center w-40 sm:w-60 py-4 text-xl font-bold text-white bg-blue-500 rounded-md transition-colors hover:bg-blue-700">
                        戻る
                    </Link>
                </div>
            </form>
        </div>
    )
};

export default LoginForm;