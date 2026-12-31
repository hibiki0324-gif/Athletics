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
        <>
            {/* スマホ幅（sm未満）：カード型レイアウト */}
            <form
                className="sm:hidden flex flex-col gap-4"
                onSubmit={onSubmit}
            >
                <div className="w-full">
                    <label htmlFor="userId-mobile" className="block mb-1.5 text-sm font-bold text-slate-900">
                        ユーザーID
                    </label>
                    <input
                        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-700"
                        id="userId-mobile"
                        type="text"
                        value={userId}
                        onChange={(e)=>setUserId(e.target.value)}
                        required
                    />
                </div>
                <div className="w-full">
                    <label htmlFor="password-mobile" className="block mb-1.5 text-sm font-bold text-slate-900">
                        パスワード
                    </label>
                    <input
                        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-700"
                        id="password-mobile"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="flex flex-col items-center gap-2 pt-2">
                    <button
                        className="w-full py-3 text-base font-bold text-white bg-red-500 rounded-md transition-colors hover:bg-red-700"
                        type="submit"
                    >
                        送信
                    </button>
                    <Link to="/"
                        className="text-xs font-bold text-gray-500 underline transition-colors hover:text-gray-700">
                        戻る
                    </Link>
                </div>
            </form>

            {/* sm以上（元のレイアウト） */}
            <div className="hidden sm:block w-full max-w-4xl mx-auto px-30">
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
                    <div className="flex justify-center pt-[20px]">
                        <button
                            className="w-60 mr-4 py-4 text-xl font-bold text-white bg-red-500 rounded-md transition-colors hover:bg-red-700"
                            type="submit"
                        >
                            送信
                        </button>
                        <Link to="/"
                            className="text-center w-60 py-4 text-xl font-bold text-white bg-blue-500 rounded-md transition-colors hover:bg-blue-700">
                            戻る
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
};

export default LoginForm;