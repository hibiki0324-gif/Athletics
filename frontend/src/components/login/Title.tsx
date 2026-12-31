
function Title(){
    return(
        <>
            {/* スマホ幅（sm未満）：カード内見出し */}
            <div className="sm:hidden w-full mb-6 text-center">
                <h1 className="text-xl font-bold text-slate-900">ログインフォーム</h1>
            </div>

            {/* sm以上（元のレイアウト） */}
            <div className="hidden sm:block w-full mt-[120px] mb-[50px] text-center">
                <h1 className="text-3xl font-bold">ログインフォーム</h1>
            </div>
        </>
    )
};

export default Title;