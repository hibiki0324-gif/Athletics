import { Link } from "react-router-dom";
import type { MatchSummary } from "../../types/match";
import { getMatchResult } from "../../utils/matchResult";

type ResultCardProps = {
    result:MatchSummary[] | undefined,
    isLoading:boolean,
}

function ResultCard({result,isLoading}:ResultCardProps){

    if (isLoading) {
        return <p className="text-center font-bold text-2xl">読み込み中...</p>;
    }

    if (!result) {
        return <p className="text-center font-bold text-2xl">試合情報が取得できませんでした。</p>;
    }

    //今日の日付（match_dateはタイムゾーン無しの文字列のため、Date化せず文字列同士で比較する）
    const now = new Date();
    const todayStr =
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    //未来日の試合を一覧表示の対象から外す
    const resultFilter = result?.filter((match)=>(
        String(match.match_date) < todayStr
    ));
    
    return(
        <>
            {resultFilter.map((match) => {
                const myTeam = match.teams.find((team) => team.team_name === "アスレチックス");
                const opponentTeam = match.teams.find((team) => team.team_name !== "アスレチックス");

                const resultLabel = getMatchResult(match);

                const badgeColor =
                    resultLabel === "WIN" ? "bg-blue-500" :
                    resultLabel === "LOSE" ? "bg-red-500" :
                    "bg-gray-400";

                return(
                    <div key={match.id} className="w-full max-w-5xl mx-auto mb-2 sm:mb-0">
                        {/* スマホ幅（sm未満） */}
                        <div className="sm:hidden flex flex-col gap-3 p-4 border border-gray-200 rounded-xl shadow-sm bg-white">
                            <div className="flex items-start justify-between gap-2">
                                <div className="text-xs text-gray-500 font-medium">
                                    <p>{match.match_date}</p>
                                    <p className="truncate max-w-[180px]">{match.venue}</p>
                                </div>
                                <span className={`shrink-0 px-3 py-1 text-xs font-bold text-white rounded ${badgeColor}`}>
                                    {resultLabel}
                                </span>
                            </div>
                            <div className="flex items-center justify-center gap-2">
                                <p className="flex-1 min-w-0 text-right text-xs text-gray-700 font-medium truncate">
                                    {myTeam?.team_name}
                                </p>
                                <p className="shrink-0 text-2xl font-bold text-slate-900">{myTeam?.final_score}</p>
                                <p className="shrink-0 text-base font-bold text-gray-300">-</p>
                                <p className="shrink-0 text-2xl font-bold text-slate-900">{opponentTeam?.final_score}</p>
                                <p className="flex-1 min-w-0 text-left text-xs text-gray-700 font-medium truncate">
                                    {opponentTeam?.team_name}
                                </p>
                            </div>
                            <Link to={`/results/${match.id}`} className="mx-auto px-6 py-2 text-xs border border-gray-300 rounded-full transition-colors hover:bg-gray-50">
                                試合詳細 ›
                            </Link>
                        </div>

                        {/* sm以上（既存のレイアウト） */}
                        <div className="hidden sm:grid sm:grid-cols-[minmax(0,10rem)_minmax(0,2fr)_10rem] items-center py-9 pl-6 border border-gray-200 rounded-xl shadow-sm bg-white transition-shadow hover:shadow-md">
                            <div className="text-base text-gray-500 font-medium border-r border-gray-200 pr-6">
                                <p>{match.match_date}</p>
                                <p className="truncate">{match.venue}</p>
                            </div>
                            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 border-r border-gray-200 px-6">
                                <div className="flex items-center justify-end gap-4">
                                    <p className="text-base text-gray-700 font-medium">
                                        {myTeam?.team_name}
                                    </p>
                                    <p className="text-4xl font-bold text-slate-900">
                                        {myTeam?.final_score}
                                    </p>
                                </div>
                                <p className="text-2xl font-bold text-gray-300">-</p>
                                <div className="flex items-center justify-start gap-4">
                                    <p className="text-4xl font-bold text-slate-900">
                                        {opponentTeam?.final_score}
                                    </p>
                                    <p className="text-base text-gray-700 font-medium">
                                        {opponentTeam?.team_name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-4">
                                <span className={`w-20 text-center py-3 text-sm font-bold text-white rounded ${badgeColor}`}>
                                    {resultLabel}
                                </span>
                                <Link to={`/results/${match.id}`} className="px-4 py-2 text-sm border border-gray-300 rounded-full transition-colors hover:bg-gray-50">
                                    試合詳細
                                </Link>
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    )
};

export default ResultCard;