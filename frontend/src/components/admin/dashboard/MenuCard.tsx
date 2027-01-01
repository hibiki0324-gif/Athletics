import { Link } from "react-router-dom";

const menuItems = [
    {
        to: "/admin/players-register",
        label: "選手管理",
        linkLabel: "選手一覧・登録へ",
        description: "選手の登録・編集・一覧表示、ポジション設定、在籍状況（論理削除）を管理します。",
        iconBg: "bg-blue-50",
        iconColor: "text-blue-600",
        hoverBorder: "hover:border-blue-300",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="3.5"></circle>
                <path d="M4.5 20c0-4.1 3.4-6.5 7.5-6.5s7.5 2.4 7.5 6.5"></path>
            </svg>
        ),
    },
    {
        to: "/admin/schedule",
        label: "試合日程管理",
        linkLabel: "試合日程一覧・登録へ",
        description: "試合日程（日付・開始時刻・球場・対戦チーム）の登録・編集・削除を行います。",
        iconBg: "bg-purple-50",
        iconColor: "text-purple-600",
        hoverBorder: "hover:border-purple-300",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                <path d="M16 3v4M8 3v4M3 10h18"></path>
            </svg>
        ),
    },
    {
        to: "/admin/results-register",
        label: "試合結果管理",
        linkLabel: "試合結果一覧・登録へ",
        description: "試合日程で登録済みの試合に、結果（スコア・イニング・バッテリー・責任投手）を入力します。",
        iconBg: "bg-green-50",
        iconColor: "text-green-600",
        hoverBorder: "hover:border-green-300",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="4" width="14" height="17" rx="2"></rect>
                <path d="M9 4h6v2.5H9z"></path>
                <path d="M8.5 13l2 2 4.5-4.5"></path>
            </svg>
        ),
    },
    {
        to: "/admin/stats-register",
        label: "個人成績管理",
        linkLabel: "個人成績一覧・登録へ",
        description: "試合ごとの出場選手・スターティングメンバーの登録・個人打撃成績の登録を行います。",
        iconBg: "bg-orange-50",
        iconColor: "text-orange-600",
        hoverBorder: "hover:border-orange-300",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8"></circle>
                <path d="M6.5 6.5c3 2.5 3 9 0 11.5"></path>
                <path d="M17.5 6.5c-3 2.5-3 9 0 11.5"></path>
            </svg>
        ),
    },
];

function MenuCard(){
    return(
        <div className="max-w-7xl mx-auto my-6 sm:my-10 px-4 sm:px-6 flex flex-col gap-6 sm:gap-9">
            <div className="flex items-end justify-between flex-wrap gap-3">
                <div className="flex flex-col gap-1">
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900">管理画面ダッシュボード</h1>
                    <p className="text-sm text-gray-500">各管理機能のメニュー一覧です</p>
                </div>
            </div>

            {/* スマホ幅（sm未満）：アイコン＋タイトルの横並びリスト */}
            <div className="sm:hidden bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                {menuItems.map((item, index) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-center gap-3.5 px-4 py-4 ${
                            index < menuItems.length - 1 ? "border-b border-gray-200" : ""
                        }`}
                    >
                        <div className={`w-10 h-10 shrink-0 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center`}>
                            {item.icon}
                        </div>
                        <span className="flex-1 text-base font-bold text-slate-900">{item.label}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7"></path>
                        </svg>
                    </Link>
                ))}
            </div>

            {/* sm以上（既存のレイアウト） */}
            <div className="hidden sm:grid sm:px-15 sm:grid-cols-1 md:grid-cols-2 sm:gap-10">
                <Link
                    to="/admin/players-register"
                    className="flex flex-col gap-7 bg-white border border-gray-200 rounded-2xl shadow-sm p-7 transition-all hover:shadow-md hover:border-blue-300 hover:-translate-y-0.5"
                >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="3.5"></circle>
                            <path d="M4.5 20c0-4.1 3.4-6.5 7.5-6.5s7.5 2.4 7.5 6.5"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-lg font-bold text-slate-900">選手管理</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            選手の登録・編集・一覧表示、ポジション設定、在籍状況（論理削除）を管理します。
                        </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-slate-900">
                        <span className="underline">選手一覧・登録へ</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M13 5l7 7-7 7"></path>
                        </svg>
                    </span>
                </Link>
                <Link
                    to="/admin/schedule"
                    className="flex flex-col gap-7 bg-white border border-gray-200 rounded-2xl shadow-sm p-7 transition-all hover:shadow-md hover:border-purple-300 hover:-translate-y-0.5"
                >
                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                            <path d="M16 3v4M8 3v4M3 10h18"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-lg font-bold text-slate-900">試合日程管理</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            試合日程（日付・開始時刻・球場・対戦チーム）の登録・編集・削除を行います。
                        </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-slate-900">
                        <span className="underline">試合日程一覧・登録へ</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M13 5l7 7-7 7"></path>
                        </svg>
                    </span>
                </Link>
                <Link
                    to="/admin/results-register"
                    className="flex flex-col gap-7 bg-white border border-gray-200 rounded-2xl shadow-sm p-7 transition-all hover:shadow-md hover:border-green-300 hover:-translate-y-0.5"
                >
                    <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="5" y="4" width="14" height="17" rx="2"></rect>
                            <path d="M9 4h6v2.5H9z"></path>
                            <path d="M8.5 13l2 2 4.5-4.5"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-lg font-bold text-slate-900">試合結果管理</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            試合日程で登録済みの試合に、結果（スコア・イニング・バッテリー・責任投手）を入力します。
                        </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-slate-900">
                        <span className="underline">試合結果一覧・登録へ</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M13 5l7 7-7 7"></path>
                        </svg>
                    </span>
                </Link>
                <Link
                    to="/admin/stats-register"
                    className="flex flex-col gap-7 bg-white border border-gray-200 rounded-2xl shadow-sm p-7 transition-all hover:shadow-md hover:border-orange-300 hover:-translate-y-0.5"
                >
                    <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="8"></circle>
                            <path d="M6.5 6.5c3 2.5 3 9 0 11.5"></path>
                            <path d="M17.5 6.5c-3 2.5-3 9 0 11.5"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-lg font-bold text-slate-900">個人成績管理</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            試合ごとの出場選手・スターティングメンバーの登録・個人打撃成績の登録を行います。
                        </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-slate-900">
                        <span className="underline">個人成績一覧・登録へ</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M13 5l7 7-7 7"></path>
                        </svg>
                    </span>
                </Link>
            </div>
        </div>
    )
};

export default MenuCard;
