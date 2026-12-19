import { useEffect, useState } from "react";

type ResultPageProps = {
    currentPage:number,
    setCurrentPage:(value:number)=>void,
    totalPages:number
}

function ResultPage({currentPage,setCurrentPage,totalPages}:ResultPageProps) {

    //ページ切り替えボタンの最大表示数
    const MAX_VISIBLE = 5;

    //表示中の窓の開始ページ番号（currentPageが窓の外に出た時だけ動かすため、stateで覚えておく）
    const [windowStart, setWindowStart] = useState<number>(1);

    useEffect(()=>{
        setWindowStart((prevStart)=>{
            const maxStart = Math.max(1, totalPages - MAX_VISIBLE + 1);
            const isOutOfView = currentPage < prevStart || currentPage > prevStart + MAX_VISIBLE - 1;

            if(isOutOfView){
                //窓の外に出た時だけ、currentPageが中央にくるように窓を再計算する
                const centered = currentPage - Math.floor(MAX_VISIBLE / 2);
                return Math.min(Math.max(1, centered), maxStart);
            }
            //窓の中にいる間はそのまま維持（totalPagesが減った時だけ範囲内に収める）
            return Math.min(prevStart, maxStart);
        });
    },[currentPage, totalPages]);

    //ページ切り替えボタン配列定義（windowStartから、残りページ数を超えない範囲で生成）
    const visiblePages =
        Array.from({length: Math.min(MAX_VISIBLE, totalPages - windowStart + 1)}, (_, i) => windowStart + i);
    const lastVisible = windowStart + visiblePages.length - 1;

    //ボタンの選択状態でCSSを切り替える
    const baseClass = "w-9 h-9 flex items-center justify-center text-sm font-bold rounded-lg transition-colors";
    const activeClass = "text-white bg-slate-900";
    const inactiveClass = "text-gray-600 hover:bg-gray-100";

    const isFirstPage = currentPage <= 1;
    const isLastPage = currentPage >= totalPages;

    return (
        <div className="flex w-full max-w-5xl mx-auto mb-[20px] justify-center items-center">
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    aria-label="前のページ"
                    disabled={isFirstPage}
                    onClick={()=>setCurrentPage(currentPage - 1)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${isFirstPage ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"}`}
                >
                    &lt;
                </button>
                {visiblePages?.map((page)=>(
                    <button
                        key={page}
                        className={`${baseClass} ${page === currentPage ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setCurrentPage(page)}
                    >
                        {page}
                    </button>
                ))}
                {lastVisible < totalPages && (
                    <span className="w-9 h-9 flex items-center justify-center text-sm text-gray-400">
                        ...
                    </span>
                )}
                <button
                    type="button"
                    aria-label="次のページ"
                    disabled={isLastPage}
                    onClick={()=>setCurrentPage(currentPage + 1)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${isLastPage ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"}`}
                >
                    &gt;
                </button>
            </div>
        </div>
    )
};

export default ResultPage;