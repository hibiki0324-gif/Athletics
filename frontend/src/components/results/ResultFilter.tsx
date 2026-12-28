type ResultFilterProps = {
    statusFilter:"all"|"WIN"|"LOSE"|"DRAW",
    setStatusFilter:(value:"all"|"WIN"|"LOSE"|"DRAW")=>void,
    sortOrder:"new"|"old",
    setSortOrder:(value:"new"|"old")=>void
}

function ResultFilter({statusFilter,setStatusFilter,sortOrder,setSortOrder}:ResultFilterProps){

    const baseClass = "px-5 py-2 text-sm font-bold rounded-full transition-colors";
    const activeClass = "text-white bg-slate-900";
    const inactiveClass = "text-gray-700 border border-gray-300 hover:bg-gray-50";

    return(
        <div className="flex flex-col sm:flex-row gap-4 max-w-5xl mx-auto sm:justify-between sm:items-center w-full px-4 sm:px-0">
            <div className="flex flex-wrap items-center gap-2">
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
                className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-full bg-white"
                value={sortOrder}
                onChange={(e)=>setSortOrder(e.target.value as "new"|"old")}
            >
                <option value="new">新しい順</option>
                <option value="old">古い順</option>
            </select>
        </div>
    )
};

export default ResultFilter;