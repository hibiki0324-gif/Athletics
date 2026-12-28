import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useLayoutEffect, useRef, useState, type ReactElement } from 'react';
import logo from '../../assets/logo.png';
import useAuth from '../../context/useAuth';
import { API_BASE_URL } from '../../utils/api';

type NavItem = {
    to: string;
    label: string;
    sub: string;
    Icon: (props: { className?: string }) => ReactElement;
};

function HomeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M3 11.5 12 4l9 7.5" />
            <path d="M5 10v9a1 1 0 0 0 1 1h3v-6h6v6h3a1 1 0 0 0 1-1v-9" />
        </svg>
    );
}

function PlayerIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" />
        </svg>
    );
}

function TrophyIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
            <path d="M8 5H5a3 3 0 0 0 3 4" />
            <path d="M16 5h3a3 3 0 0 1-3 4" />
            <path d="M12 12v3" />
            <path d="M9 19h6" />
            <path d="M10 15h4l.5 4h-5l.5-4Z" />
        </svg>
    );
}

function StatsIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M4 20V10" />
            <path d="M10 20V4" />
            <path d="M16 20v-7" />
            <path d="M20 20H4" />
        </svg>
    );
}

function ChevronIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m9 5 7 7-7 7" />
        </svg>
    );
}

const NAV_ITEMS: NavItem[] = [
    { to: '/', label: 'トップページ', sub: 'TOP', Icon: HomeIcon },
    { to: '/players', label: '選手紹介', sub: 'PLAYER', Icon: PlayerIcon },
    { to: '/results', label: '試合結果', sub: 'RESULT', Icon: TrophyIcon },
    { to: '/stats', label: '個人成績', sub: 'STATS', Icon: StatsIcon },
];

function Header() {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const {isLoggedIn, isAdmin, logout} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        closeMenu();
    }, [location.pathname]);

    const handleLogout = async () => {
        await fetch(`${API_BASE_URL}/auth/logout`, {
            method: "POST",
            credentials: "include",
        });
        logout();
        closeMenu();
        navigate("/");
    };

    // ヘッダーは fixed で配置し、展開時の高さ分をスペーサーで確保する。
    // sticky のまま高さを縮めるとページ全体の高さが変わり、短いページでは
    // スクロール位置が押し戻されて「格納→展開→格納…」とループしてカクつくため。
    const headerRef = useRef<HTMLElement>(null);
    const isScrolledRef = useRef(false);
    // 子要素の transition イベントもバブリングしてくるため、実行中の数で管理する
    const runningTransitionsRef = useRef(0);
    const [spacerHeight, setSpacerHeight] = useState<number>(0);

    useLayoutEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        // 展開状態で静止しているときだけ高さを計測する
        const measure = () => {
            if (isScrolledRef.current || runningTransitionsRef.current > 0) return;
            setSpacerHeight(header.offsetHeight);
        };

        const handleTransitionStart = () => {
            runningTransitionsRef.current += 1;
        };
        const handleTransitionEnd = () => {
            runningTransitionsRef.current = Math.max(0, runningTransitionsRef.current - 1);
            measure();
        };

        measure();

        const observer = new ResizeObserver(measure);
        observer.observe(header);
        header.addEventListener('transitionrun', handleTransitionStart);
        header.addEventListener('transitionend', handleTransitionEnd);
        header.addEventListener('transitioncancel', handleTransitionEnd);

        return () => {
            observer.disconnect();
            header.removeEventListener('transitionrun', handleTransitionStart);
            header.removeEventListener('transitionend', handleTransitionEnd);
            header.removeEventListener('transitioncancel', handleTransitionEnd);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY > 0;
            isScrolledRef.current = scrolled;
            setIsScrolled(scrolled);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
        <div aria-hidden="true" style={{ height: spacerHeight }} />
        <header ref={headerRef} className="fixed top-0 inset-x-0 z-50 bg-white">

            {/* ロゴ・ログイン（sm以上） */}
            <div
                className={`
                    hidden sm:grid grid-cols-3 items-center
                    overflow-hidden
                    transition-all duration-300
                    ${isScrolled
                        ? 'max-h-0 opacity-0'
                        : 'max-h-[500px] opacity-100'
                    }
                `}
            >
                <div></div>
                <div className="flex justify-center mt-[10px]">
                    <img
                        src={logo}
                        alt="チームlogo"
                        className="w-[20%] h-auto"
                    />
                </div>
                <div className="flex justify-end pr-[50px] gap-6 font-medium text-lg">
                    {isLoggedIn ? (
                        <>
                            {isAdmin && (
                                <div className="pl-2">
                                    <Link to="/admin">管理ページ</Link>
                                </div>
                            )}
                            <button onClick={handleLogout} className="pl-2">
                                ログアウト
                            </button>
                        </>
                    ) : (
                        <Link to="/login">ログイン</Link>
                    )}
                </div>
            </div>

            {/* メニュー（sm以上） */}
            <div
                className={`
                    hidden sm:block
                    transition-all duration-300
                    ${isScrolled
                        ? 'mt-[15px] mb-[15px]'
                        : 'mt-[35px] mb-[30px]'
                    }
                `}
            >
                <ul className="grid grid-cols-4 items-center">

                    <li className="font-medium">
                        <Link
                            to="/"
                            className="flex flex-col items-center text-xl"
                        >
                            トップページ
                            <span className="text-sm">TOP</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/players"
                            className="flex flex-col items-center text-xl"
                        >
                            選手紹介
                            <span className="text-sm">PLAYER</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/results"
                            className="flex flex-col items-center text-xl"
                        >
                            試合結果
                            <span className="text-sm">RESULT</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/stats"
                            className="flex flex-col items-center text-xl"
                        >
                            個人成績
                            <span className="text-sm">STATS</span>
                        </Link>
                    </li>

                </ul>
            </div>

            {/* コンパクトヘッダー（sm未満） */}
            <div className="relative flex items-center h-14 px-4 sm:hidden">
                <img
                    src={logo}
                    alt="チームlogo"
                    className="mx-auto h-9 w-auto"
                />
                <button
                    type="button"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    className="absolute right-4 flex h-9 w-9 items-center justify-center text-slate-900"
                >
                    {isMenuOpen ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                            <path d="M6 6 18 18" />
                            <path d="M18 6 6 18" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                            <path d="M4 7h16" />
                            <path d="M4 12h16" />
                            <path d="M4 17h16" />
                        </svg>
                    )}
                </button>
            </div>

        </header>

        {/* モバイルメニュー：オーバーレイ＋ドロワー（sm未満） */}
        <div
            className={`
                sm:hidden fixed inset-x-0 top-14 bottom-0 z-40 bg-black/40
                transition-opacity duration-300
                ${isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}
            `}
            onClick={closeMenu}
            aria-hidden="true"
        />
        <div
            id="mobile-menu"
            className={`
                sm:hidden fixed left-0 top-14 bottom-0 z-40 flex w-[78%] max-w-xs
                flex-col overflow-y-auto bg-white shadow-xl
                transition-transform duration-300
                ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}
        >
            <ul className="flex-1 py-2">
                {NAV_ITEMS.map((item) => {
                    const active = location.pathname === item.to;
                    return (
                        <li key={item.to}>
                            <Link
                                to={item.to}
                                onClick={closeMenu}
                                className={`flex items-center gap-3 px-5 py-4 font-bold ${
                                    active ? 'bg-blue-50 text-blue-900' : 'text-slate-700'
                                }`}
                            >
                                <item.Icon className="h-5 w-5 shrink-0" />
                                <span className="flex-1">{item.label}</span>
                                <ChevronIcon className="h-4 w-4 shrink-0 text-gray-400" />
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <div className="border-t border-gray-100 px-5 py-4">
                {isLoggedIn ? (
                    <div className="flex flex-col gap-3">
                        {isAdmin && (
                            <Link to="/admin" onClick={closeMenu} className="font-medium text-slate-700">
                                管理ページ
                            </Link>
                        )}
                        <button onClick={handleLogout} className="text-left font-medium text-slate-700">
                            ログアウト
                        </button>
                    </div>
                ) : (
                    <Link
                        to="/login"
                        onClick={closeMenu}
                        className="block rounded-lg bg-blue-900 py-3 text-center font-bold text-white"
                    >
                        ログイン
                    </Link>
                )}
            </div>
        </div>
        </>
    );
}

export default Header;