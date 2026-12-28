import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import logo from '../../assets/logo.png';
import useAuth from '../../context/useAuth';
import { API_BASE_URL } from '../../utils/api';

function Header() {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const {isLoggedIn, isAdmin, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await fetch(`${API_BASE_URL}/auth/logout`, {
            method: "POST",
            credentials: "include",
        });
        logout();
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

            {/* ロゴ・ログイン */}
            <div
                className={`
                    flex flex-col items-center gap-2
                    sm:grid sm:grid-cols-3 sm:gap-0
                    overflow-hidden
                    transition-all duration-300
                    ${isScrolled
                        ? 'max-h-0 opacity-0'
                        : 'max-h-[500px] opacity-100'
                    }
                `}
            >
                <div className="hidden sm:block"></div>
                <div className="flex justify-center mt-[10px]">
                    <img
                        src={logo}
                        alt="チームlogo"
                        className="w-[28%] sm:w-[20%] h-auto"
                    />
                </div>
                <div className="flex justify-center sm:justify-end pr-0 sm:pr-[50px] gap-4 sm:gap-6 font-medium text-base sm:text-lg">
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

            {/* メニュー */}
            <div
                className={`
                    transition-all duration-300
                    ${isScrolled
                        ? 'mt-[15px] mb-[15px]'
                        : 'mt-[35px] mb-[30px]'
                    }
                `}
            >
                <ul className="grid grid-cols-2 gap-y-3 sm:grid-cols-4 sm:gap-y-0 items-center">

                    <li className="font-medium">
                        <Link
                            to="/"
                            className="flex flex-col items-center text-base sm:text-xl"
                        >
                            トップページ
                            <span className="text-xs sm:text-sm">TOP</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/players"
                            className="flex flex-col items-center text-base sm:text-xl"
                        >
                            選手紹介
                            <span className="text-xs sm:text-sm">PLAYER</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/results"
                            className="flex flex-col items-center text-base sm:text-xl"
                        >
                            試合結果
                            <span className="text-xs sm:text-sm">RESULT</span>
                        </Link>
                    </li>

                    <li className="font-medium">
                        <Link
                            to="/stats"
                            className="flex flex-col items-center text-base sm:text-xl"
                        >
                            個人成績
                            <span className="text-xs sm:text-sm">STATS</span>
                        </Link>
                    </li>

                </ul>
            </div>

        </header>
        </>
    );
}

export default Header;