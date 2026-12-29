import { useEffect, useState } from 'react';
import main from '../../assets/mainvisual.png'
import type { MatchSummary, MatchTeamInnings } from '../../types/match';
import { API_BASE_URL } from "../../utils/api";

function MainVisual() {

    //初回マウント時に試合結果データ取得
    const [matches,setMatches] = useState<MatchSummary[] | undefined>(undefined);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(false);

    useEffect(()=>{
        const getMatches = async() => {
            try{
                setLoading(true);
                setError(false);

                const resMatches = await fetch(`${API_BASE_URL}/matches`);

                if(!resMatches.ok){
                    throw new Error("試合結果の取得に失敗しました。");
                }

                const resMatchesData:MatchSummary[] = await resMatches.json();
                setMatches(resMatchesData);

            } catch(error){
                console.error(error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }
        getMatches();
    },[]);

    //現在日時を基準に直近の試合結果を一件取得
    //match_dateは日付のみの文字列（タイムゾーン情報なし）のためUTC 0時として解釈されてしまうので、
    //Dateオブジェクト化せずローカル日付の文字列同士で比較する
    const now = new Date();
    const todayStr =
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const pastMatches = matches
        ?.filter((match) => match.match_date < todayStr)
        .sort((a, b) => (a.match_date < b.match_date ? 1 : -1));

    const lastMatch = pastMatches?.[0];
    const lastMatchId = pastMatches?.[0]?.id;

    //取得したidのイニングスコアを取得する
    const [lastMatchScore,setLastMatchScore] = useState<MatchTeamInnings[] | undefined>(undefined);

    useEffect(()=>{
        if(!lastMatchId) return;

        const getLastMatchScore = async()=>{
            try{
                const resMatchScore = 
                    await fetch(`${API_BASE_URL}/matches/${lastMatchId}/innings`);

                if(!resMatchScore.ok){
                    throw new Error("スコア情報の取得に失敗しました。");
                }

                const resMatchScoreData:MatchTeamInnings[] = await resMatchScore.json();
                setLastMatchScore(resMatchScoreData);

            } catch(error) {
                alert(error)
            }
        }
        getLastMatchScore();
    },[lastMatchId]);

    //対戦相手のチーム名取得
    const opponentTeam = lastMatch?.teams.find((team)=>team.team_name !== "アスレチックス")?.team_name;
    //homeTeam、awayTeam取得
    const homeTeam = lastMatchScore?.find((team)=>team.is_home);
    const awayTeam = lastMatchScore?.find((team)=>!team.is_home);

    //スコアボード合計用
    const homeFinalScore = lastMatch?.teams.find((team)=>team.is_home)?.final_score;
    const awayFinalScore = lastMatch?.teams.find((team)=>!team.is_home)?.final_score;

    //イニングカラム用配列
    const innings = [1,2,3,4,5,6,7];

    return (
        <div className='relative w-full h-[420px] sm:h-[500px] overflow-hidden flex items-center justify-center'>
            <img src={main} alt="試合風景・チーム写真" className="absolute inset-0 w-full h-full object-cover" />
            <div className="relative z-10 bg-black/75 rounded-lg w-[90%] sm:w-[65%]">
                <div className="flex flex-wrap items-baseline gap-x-2 px-4 pt-3 pb-3 sm:px-6 sm:pt-4 sm:pb-4">
                    <h1 className="text-white text-base sm:text-lg font-bold">直近の試合結果</h1>
                    {!loading && !error && lastMatch && (
                        <p className="text-xs sm:text-base text-gray-300">
                            {`${lastMatch.match_date.replaceAll("-", "/")} VS ${opponentTeam}`}
                        </p>
                    )}
                </div>
                {loading ? (
                    <div className="px-4 py-6 sm:px-6 sm:py-8 text-center text-sm sm:text-base text-gray-300">
                        試合結果を読み込んでいます...
                    </div>
                ) : error ? (
                    <div className="px-4 py-6 sm:px-6 sm:py-8 text-center text-sm sm:text-base text-red-400">
                        試合結果を取得できませんでした。
                    </div>
                ) : !lastMatch ? (
                    <div className="px-4 py-6 sm:px-6 sm:py-8 text-center text-sm sm:text-base text-gray-300">
                        試合結果はまだ登録されていません
                    </div>
                ) : (
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="text-white border-t">
                            <th className="border-r px-2 py-2 sm:px-6 sm:py-4 text-left text-xs sm:text-base font-normal">TEAM</th>
                            {innings.map((num)=>(
                                <th key={num} className="px-1 py-2 sm:px-4 sm:py-4 text-xs sm:text-base font-normal">{num}</th>
                            ))}
                            <th className="px-1 py-2 sm:px-4 sm:py-4 text-xs sm:text-base font-normal">R</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-t text-white">
                            <th className="border-r px-2 py-3 sm:px-6 sm:py-6 text-left text-xs sm:text-base font-bold text-white whitespace-nowrap">{awayTeam?.team_name}</th>
                            {innings.map((num)=>{
                                const inning = awayTeam?.innings.find((i)=>i.inning_number === num);
                                return (
                                    <td key={num} className="px-1 py-3 sm:px-4 sm:py-6 text-center text-xs sm:text-base">
                                        {inning?.runs ?? ""}
                                    </td>
                                );
                            })}
                            <td className="text-center text-base sm:text-2xl font-bold">{awayFinalScore}</td>
                        </tr>
                        <tr className="border-t text-white">
                            <th className="border-r px-2 py-3 sm:px-6 sm:py-6 text-left text-xs sm:text-base font-bold text-white whitespace-nowrap">{homeTeam?.team_name}</th>
                            {innings.map((num)=>{
                                const inning = homeTeam?.innings.find((i)=>i.inning_number === num);
                                return (
                                    <td key={num} className="px-1 py-3 sm:px-4 sm:py-6 text-center text-xs sm:text-base">
                                        {inning?.runs ?? ""}
                                    </td>
                                );
                            })}
                            <td className="text-center text-base sm:text-2xl font-bold">{homeFinalScore}</td>
                        </tr>
                    </tbody>
                </table>
                )}
            </div>
        </div>
    )
};

export default MainVisual;