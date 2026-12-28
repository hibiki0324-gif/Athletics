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

                return(
                    <div key={match.id} className="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_minmax(0,2fr)_10rem] items-center w-full max-w-5xl mx-auto py-6 sm:py-9 px-6 sm:pl-6 sm:pr-0 gap-4 sm:gap-0 border border-gray-200 rounded-xl shadow-sm bg-white transition-shadow hover:shadow-md">
                        <div className="text-base text-gray-500 font-medium sm:border-r border-gray-200 sm:pr-6">
                            <p>{match.match_date}</p>
                            <p className="truncate">{match.venue}</p>
                        </div>
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6 sm:border-r border-gray-200 sm:px-6">
                            <div className="flex items-center justify-end gap-2 sm:gap-4">
                                <p className="text-sm sm:text-base text-gray-700 font-medium">
                                    {myTeam?.team_name}
                                </p>
                                <p className="text-2xl sm:text-4xl font-bold text-slate-900">
                                    {myTeam?.final_score}
                                </p>
                            </div>
                            <p className="text-2xl font-bold text-gray-300">-</p>
                            <div className="flex items-center justify-start gap-2 sm:gap-4">
                                <p className="text-2xl sm:text-4xl font-bold text-slate-900">
                                    {opponentTeam?.final_score}
                                </p>
                                <p className="text-sm sm:text-base text-gray-700 font-medium">
                                    {opponentTeam?.team_name}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-row sm:flex-col items-center justify-center gap-4">
                            <span className={`w-20 text-center py-3 text-sm font-bold text-white rounded ${
                                resultLabel === "WIN" ? "bg-blue-500" :
                                resultLabel === "LOSE" ? "bg-red-500" :
                                "bg-gray-400"
                            }`}>
                                {resultLabel}
                            </span>
                            <Link to={`/results/${match.id}`} className="px-4 py-2 text-sm border border-gray-300 rounded-full transition-colors hover:bg-gray-50">
                                試合詳細
                            </Link>
                        </div>
                    </div>
                );
            })}
        </>
    )
};

export default ResultCard;