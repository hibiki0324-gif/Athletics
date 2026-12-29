import { Link } from "react-router-dom";
import useNextMatch from "../../hooks/useNextMatch";

function NextGame() {
    const { nextMatch, loading, error } = useNextMatch();

    // 日付表示用
    const formatDate = (date: string) => {
        const [year, month, day] = date.split("-").map(Number);

        return `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
    };

    // 曜日表示用
    const formatWeekday = (date: string) => {
        const [year, month, day] = date.split("-").map(Number);
        const weekday = new Date(year, month - 1, day).getDay();
        const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

        return weekdays[weekday];
    };

    // 時刻表示用
    const formatTime = (time: string) => {
        return time.slice(0, 5);
    };

    // 対戦チームをホーム・ビジターに分ける
    const homeTeam = nextMatch?.teams.find((team) => team.is_home);
    const awayTeam = nextMatch?.teams.find((team) => !team.is_home);

    return (
        <div className="border border-gray-200 rounded-xl shadow-sm bg-white px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center justify-between mb-4">
                <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    NEXT GAME
                    <span className="block mt-2 text-xs sm:text-sm font-medium text-gray-500">
                        次の試合日程
                    </span>
                </p>

                <Link
                    to="/schedule"
                    className="text-xs sm:text-sm font-medium text-gray-500 hover:underline"
                >
                    試合日程を見る
                    <span className="ml-1">&gt;</span>
                </Link>
            </div>

            {loading ? (
                <div className="py-8 text-center text-sm sm:text-base text-gray-500">
                    試合日程を読み込んでいます...
                </div>
            ) : error ? (
                <div className="py-8 text-center text-sm sm:text-base text-red-500">
                    試合日程を取得できませんでした。
                </div>
            ) : nextMatch ? (
                <div>
                    <p className="text-base sm:text-xl font-bold text-slate-900 py-4">
                        {formatDate(nextMatch.match_date)}

                        <span className="ml-3 text-sm sm:text-base font-medium text-gray-600">
                            ({formatWeekday(nextMatch.match_date)})
                        </span>

                        <span className="ml-3 text-sm sm:text-base font-medium text-gray-600">
                            {formatTime(nextMatch.start_time)}試合開始
                        </span>

                        <span className="block text-sm sm:text-base font-medium text-gray-600">
                            {nextMatch.venue || "球場未定"}
                        </span>
                    </p>

                    <div className="flex items-center justify-center mt-6 pt-6 pb-4">
                        <p className="text-base sm:text-xl font-bold text-slate-900 text-center">
                            {homeTeam?.team_name ?? "未設定"}
                        </p>

                        <p className="mx-2 text-base sm:text-xl font-bold text-slate-900">
                            VS
                        </p>

                        <p className="text-base sm:text-xl font-bold text-slate-900 text-center">
                            {awayTeam?.team_name ?? "未設定"}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="py-8 text-center text-sm sm:text-base text-gray-500">
                    次の試合は登録されていません
                </div>
            )}
        </div>
    );
}

export default NextGame;