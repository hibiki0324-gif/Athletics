type ResultFilterProps = {
    statusFilter:"all"|"WIN"|"LOSE"|"DRAW",
    setStatusFilter:(value:"all"|"WIN"|"LOSE"|"DRAW")=>void,
    sortOrder:"new"|"old",
    setSortOrder:(value:"new"|"old")=>void
}

function ResultFilter({statusFilter,setStatusFilter,sortOrder,setSortOrder}:ResultFilterProps){

    const baseClass = "px-3 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm font-bold rounded-full transition-colors whitespace-nowrap";
    const activeClass = "text-white bg-slate-900";
    const inactiveClass = "text-gray-700 border border-gray-300 hover:bg-gray-50";

    const mobileBaseClass = "px-2.5 py-1 text-[13px] font-bold rounded-full transition-colors whitespace-nowrap";

    return(
        <div className="max-w-5xl mx-auto w-full">
            {/* スマホ幅（sm未満）：フィルター・ソートを1行に収める簡易表示 */}
            <div className="sm:hidden flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                    <button
                        className={`${mobileBaseClass} ${statusFilter === "all" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("all")}
                    >
                        すべて
                    </button>
                    <button
                        className={`${mobileBaseClass} ${statusFilter === "WIN" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("WIN")}
                    >
                        勝利
                    </button>
                    <button
                        className={`${mobileBaseClass} ${statusFilter === "LOSE" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("LOSE")}
                    >
                        敗戦
                    </button>
                    <button
                        className={`${mobileBaseClass} ${statusFilter === "DRAW" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("DRAW")}
                    >
                        引き分け
                    </button>
                </div>
                <div className="relative shrink-0">
                    <select
                        className="appearance-none pl-2 pr-4 py-1 text-[13px] text-gray-700 border border-gray-300 rounded-full bg-white"
                        value={sortOrder}
                        onChange={(e)=>setSortOrder(e.target.value as "new"|"old")}
                    >
                        <option value="new">新しい順</option>
                        <option value="old">古い順</option>
                    </select>
                    <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[8px] text-gray-400">▾</span>
                </div>
            </div>

            {/* sm以上（既存のレイアウト） */}
            <div className="hidden sm:flex justify-between items-center w-full gap-2">
                <div className="flex items-center gap-2">
                    <button
                        className={`${baseClass} ${statusFilter === "all" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("all")}
                    >
                        すべて
                    </button>
                    <button
                        className={`${baseClass} ${statusFilter === "WIN" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("WIN")}
                    >
                        勝利
                    </button>
                    <button
                        className={`${baseClass} ${statusFilter === "LOSE" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("LOSE")}
                    >
                        敗戦
                    </button>
                    <button
                        className={`${baseClass} ${statusFilter === "DRAW" ? activeClass : inactiveClass}`}
                        type="button"
                        onClick={()=>setStatusFilter("DRAW")}
                    >
                        引き分け
                    </button>
                </div>
                <select
                    className="shrink-0 px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-full bg-white"
                    value={sortOrder}
                    onChange={(e)=>setSortOrder(e.target.value as "new"|"old")}
                >
                    <option value="new">新しい順</option>
                    <option value="old">古い順</option>
                </select>
            </div>
        </div>
    )
};

export default ResultFilter;