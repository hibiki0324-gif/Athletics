import { Link } from "react-router-dom";
import type { Player } from "../../types/player";
import type { SeasonStatsRow } from "../../types/stats";
import playerImg from '../../assets/no-image.png'

type PlayerDetailCardProps = {
    player?: Player;
    seasonStats?: SeasonStatsRow[];
    latestSeasonStat?: SeasonStatsRow;
};

//打率・出塁率・長打率の表示用（0.352 → .352）
const formatAvg = (value: number) => value.toFixed(3).replace(/^0\./, ".");

function PlayerDetailCard({ player, seasonStats, latestSeasonStat }: PlayerDetailCardProps){
    if (!player) {
        return <p>選手情報が見つかりませんでした。</p>;
    }

    //年度が新しい順に並べる
    const sortedSeasonStats =
        seasonStats?.slice().sort((a, b) => b.season.year - a.season.year);

    return(
        <div className="flex flex-col gap-6 sm:gap-8 w-full max-w-5xl mx-auto py-6 px-4 sm:px-6">
            <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-500">
                <Link to="/" className="hover:underline">TOP</Link>
                <span>&gt;</span>
                <Link to="/players" className="hover:underline">選手紹介</Link>
                <span>&gt;</span>
                <span className="text-slate-900 font-medium">選手詳細</span>
            </div>

            {/* スマホ幅（sm未満） */}
            <div className="sm:hidden flex flex-col gap-6">
                <div className="flex items-center gap-4 border border-gray-200 shadow-sm bg-white px-4 py-4">
                    <div className="w-28 shrink-0">
                        <img src={playerImg} alt="選手画像" className="w-full h-auto object-cover" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-3xl font-bold text-blue-900">{player.uniform_number}</p>
                        <p className="text-xl font-bold text-slate-900">{player.name}</p>
                        <p className="mt-1 inline-block w-fit px-2.5 py-1 text-xs font-medium text-gray-600 border border-gray-300 rounded-full">
                            {player.throwing_hand}投{player.batting_hand}打
                        </p>
                    </div>
                </div>

                <div>
                    <p className="mb-3 text-lg font-bold text-slate-900">今シーズン成績</p>
                    <div className="overflow-x-auto border border-gray-200 shadow-sm bg-white">
                        <table className="w-full table-fixed border-collapse text-center">
                            <tbody>
                                <tr className="bg-gray-100 text-xs font-medium text-gray-600">
                                    <th className="border border-gray-200 px-3 py-2">試合数</th>
                                    <th className="border border-gray-200 px-3 py-2">打率</th>
                                    <th className="border border-gray-200 px-3 py-2">安打</th>
                                    <th className="border border-gray-200 px-3 py-2">本塁打</th>
                                </tr>
                                <tr className="bg-white text-lg font-bold text-slate-900">
                                    <td className="border border-gray-200 px-3 py-2">{latestSeasonStat?.stat.games ?? 0}</td>
                                    <td className="border border-gray-200 px-3 py-2">{formatAvg(latestSeasonStat?.stat.batting_average ?? 0)}</td>
                                    <td className="border border-gray-200 px-3 py-2">{latestSeasonStat?.stat.hits ?? 0}</td>
                                    <td className="border border-gray-200 px-3 py-2">{latestSeasonStat?.stat.home_runs ?? 0}</td>
                                </tr>
                                <tr className="bg-gray-100 text-xs font-medium text-gray-600">
                                    <th className="border border-gray-200 px-3 py-2">打点</th>
                                    <th className="border border-gray-200 px-3 py-2">盗塁</th>
                                    <th className="border border-gray-200 px-3 py-2">出塁率</th>
                                    <th className="border border-gray-200 px-3 py-2">OPS</th>
                                </tr>
                                <tr className="bg-white text-lg font-bold text-slate-900">
                                    <td className="border border-gray-200 px-3 py-2">{latestSeasonStat?.stat.runs_batted_in ?? 0}</td>
                                    <td className="border border-gray-200 px-3 py-2">{latestSeasonStat?.stat.stolen_bases ?? 0}</td>
                                    <td className="border border-gray-200 px-3 py-2">{formatAvg(latestSeasonStat?.stat.on_base_percentage ?? 0)}</td>
                                    <td className="border border-gray-200 px-3 py-2">{(latestSeasonStat?.stat.ops ?? 0).toFixed(3)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* sm以上（既存のレイアウト） */}
            <div className="hidden sm:flex sm:flex-col sm:gap-8">
                <div className="flex items-center gap-6 border border-gray-200 shadow-sm bg-white px-8 py-4">
                    <p className="text-6xl font-bold text-blue-900">{player.uniform_number}</p>
                    <div>
                        <p className="text-3xl font-bold text-slate-900 pb-2">{player.name}</p>
                        <p className="mt-2 inline-block px-3 py-2 text-base font-medium text-gray-600 border border-gray-300 rounded-full">
                            {player.throwing_hand}投{player.batting_hand}打
                        </p>
                    </div>
                    <div className="w-[25%] ml-auto">
                        <img src={playerImg} alt="選手画像" className="w-full h-auto object-cover" />
                    </div>
                </div>

                <div>
                    <p className="mb-4 text-xl font-bold text-slate-900">今シーズン成績</p>
                    <div className="overflow-x-auto border border-gray-200 shadow-sm bg-white">
                        <table className="w-full table-fixed border-collapse text-center">
                            <thead>
                                <tr className="bg-gray-100 text-sm font-medium text-gray-600">
                                    <th className="border border-gray-200 px-5 py-3">試合数</th>
                                    <th className="border border-gray-200 px-5 py-3">打率</th>
                                    <th className="border border-gray-200 px-5 py-3">安打</th>
                                    <th className="border border-gray-200 px-5 py-3">本塁打</th>
                                    <th className="border border-gray-200 px-5 py-3">打点</th>
                                    <th className="border border-gray-200 px-5 py-3">盗塁</th>
                                    <th className="border border-gray-200 px-5 py-3">出塁率</th>
                                    <th className="border border-gray-200 px-5 py-3">長打率</th>
                                    <th className="border border-gray-200 px-5 py-3">OPS</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="bg-white text-2xl font-bold text-slate-900">
                                    <td className="border border-gray-200 px-5 py-3">{latestSeasonStat?.stat.games ?? 0}</td>
                                    <td className="border border-gray-200 px-5 py-3">{formatAvg(latestSeasonStat?.stat.batting_average ?? 0)}</td>
                                    <td className="border border-gray-200 px-5 py-3">{latestSeasonStat?.stat.hits ?? 0}</td>
                                    <td className="border border-gray-200 px-5 py-3">{latestSeasonStat?.stat.home_runs ?? 0}</td>
                                    <td className="border border-gray-200 px-5 py-3">{latestSeasonStat?.stat.runs_batted_in ?? 0}</td>
                                    <td className="border border-gray-200 px-5 py-3">{latestSeasonStat?.stat.stolen_bases ?? 0}</td>
                                    <td className="border border-gray-200 px-5 py-3">{formatAvg(latestSeasonStat?.stat.on_base_percentage ?? 0)}</td>
                                    <td className="border border-gray-200 px-5 py-3">{formatAvg(latestSeasonStat?.stat.slugging_percentage ?? 0)}</td>
                                    <td className="border border-gray-200 px-5 py-3">{(latestSeasonStat?.stat.ops ?? 0).toFixed(3)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div>
                <p className="mb-4 text-lg sm:text-xl font-bold text-slate-900">年度別打撃成績</p>
                <div className="overflow-x-auto border border-gray-200 shadow-sm bg-white">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-600 text-white font-bold text-xs sm:text-base">
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-left whitespace-nowrap">年度</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">試合</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">打率</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">安打</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">本塁打</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">打点</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">盗塁</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">出塁率</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">長打率</th>
                                <th className="px-2 py-2 sm:px-4 sm:py-3 text-right whitespace-nowrap">OPS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedSeasonStats && sortedSeasonStats.length > 0 ? (
                                sortedSeasonStats.map((row)=>(
                                    <tr key={row.season.id} className="border-b border-gray-100 last:border-0 text-xs sm:text-lg text-slate-900">
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 whitespace-nowrap">{row.season.year}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.games}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{formatAvg(row.stat.batting_average)}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.hits}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.home_runs}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.runs_batted_in}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.stolen_bases}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{formatAvg(row.stat.on_base_percentage)}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{formatAvg(row.stat.slugging_percentage)}</td>
                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-right">{row.stat.ops.toFixed(3)}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td className="px-2 py-2 sm:px-4 sm:py-3 text-center text-gray-500" colSpan={10}>
                                        成績データがありません
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div>
                <Link
                    to="/players"
                    className="inline-block px-6 py-3 text-base font-bold text-slate-900 border border-gray-300 rounded-full transition-colors hover:bg-gray-50"
                >
                    &lt; 選手一覧に戻る
                </Link>
            </div>
        </div>
    )
};

export default PlayerDetailCard;
