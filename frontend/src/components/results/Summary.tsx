import type { MatchSummary, Season } from "../../types/match";
import { getMatchResult } from "../../utils/matchResult";

type SummaryProps={
    seasons:Season[] | undefined,
    result:MatchSummary[] | undefined
}

function Summary({seasons,result}:SummaryProps){

    //nowYearのシーズンを抽出
    const nowYear:number = new Date().getFullYear();
    const nowSeasonData = seasons?.find((season)=>season.year === nowYear);
    const nowSeasonYear = nowSeasonData?.year;
    
    //今日の日付（match_dateはタイムゾーン無しの文字列のため、Date化せず文字列同士で比較する）
    const now = new Date();
    const todayStr =
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    //nowYearの試合結果を取得（対戦チーム確定済み・既に終わった試合のみ）
    const nowYearResult = 
        result?.filter((result)=>
            result.season_id === nowSeasonData?.id &&
            result.teams.length > 0 &&
            result.match_date < todayStr
        );
    
    //nowYearの試合数カウント
    const resultCount = nowYearResult?.length ?? 0;
    
    //nowYearの試合を1件ずつ見て、自チーム/相手チームのスコアを比較し勝敗を集計
    let winCount = 0;
    let loseCount = 0;
    let drawCount = 0;

    nowYearResult?.forEach((match)=>{
        
        const resultLabel = getMatchResult(match);

        if(resultLabel === "WIN"){
            winCount++;
        } else if(resultLabel === "LOSE"){
            loseCount++;
        } else if(resultLabel === "DRAW"){
            drawCount++;
        }
    });

    //勝率（引き分けを除いた試合数が分母。対象試合が無い場合はnull）
    const winRate =
        winCount + loseCount === 0
            ? null
            : winCount / (winCount + loseCount);

    return(
        <div className="flex items-center w-full max-w-5xl mx-auto border border-gray-200 rounded-xl shadow-sm bg-white">
            <div className="shrink-0 flex items-center gap-4 bg-slate-900 text-white rounded-xl px-4 py-4 sm:px-7 sm:py-7">
                <div>
                    <p className="text-sm sm:text-base font-bold">{`${nowSeasonYear}年シーズン`}</p>
                    <p className="text-[10px] sm:text-xs text-gray-300">最終更新日時点</p>
                </div>
            </div>
            <div className="flex-1 grid grid-cols-3 sm:grid-cols-5 items-center gap-3 sm:gap-6 px-4 sm:px-10">
                <div className="text-center sm:border-r sm:border-gray-200">
                    <p className="text-xs sm:text-sm text-gray-500 font-medium">試合数</p>
                    <p className="text-xl sm:text-3xl font-bold text-slate-900">{resultCount}<span className="text-xs sm:text-base font-medium text-gray-500 ml-1">試合</span></p>
                </div>
                <div className="text-center sm:border-r sm:border-gray-200">
                    <p className="text-xs sm:text-sm text-gray-500 font-medium">勝利</p>
                    <p className="text-xl sm:text-3xl font-bold text-slate-900">{winCount}<span className="text-xs sm:text-base font-medium text-gray-500 ml-1">勝</span></p>
                </div>
                <div className="text-center sm:border-r sm:border-gray-200">
                    <p className="text-xs sm:text-sm text-gray-500 font-medium">敗戦</p>
                    <p className="text-xl sm:text-3xl font-bold text-slate-900">{loseCount}<span className="text-xs sm:text-base font-medium text-gray-500 ml-1">敗</span></p>
                </div>
                <div className="hidden sm:block text-center sm:border-r sm:border-gray-200">
                    <p className="text-sm text-gray-500 font-medium">引き分け</p>
                    <p className="text-3xl font-bold text-slate-900">{drawCount}<span className="text-base font-medium text-gray-500 ml-1">分</span></p>
                </div>
                <div className="hidden sm:block text-center">
                    <p className="text-sm text-gray-500 font-medium">勝率</p>
                    <p className="text-3xl font-bold text-slate-900">{winRate !== null ? winRate.toFixed(3).replace(/^0/, "") : "-"}</p>
                </div>
            </div>
        </div>
    )
};

export default Summary;