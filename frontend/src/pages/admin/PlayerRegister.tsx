import { useEffect, useState } from "react";
import PlayerRegisterForm from "../../components/admin/players/PlayerRegisterForm";
import PlayerList from "../../components/admin/players/PlayerList";
import Title from "../../components/admin/players/Title";
import type { Player, Position } from "../../types/player";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getCsrfToken } from "../../utils/csrf";
import { API_BASE_URL } from "../../utils/api";


function PlayerRegister() {

    /* ポジションデータ・選手データを初回取得 */
    const [positions,setPositions] = useState<Position[] | undefined>(undefined);

    useEffect(()=>{

        const getPositions = async()=>{
            try{
                const positionResponse = await fetch(`${API_BASE_URL}/positions`);

                if(!positionResponse.ok){
                    throw new Error("ポジションデータの取得に失敗しました。");
                }

                const positionResponseData:Position[] = await positionResponse.json();
                setPositions(positionResponseData);
            }
            catch(error){
                alert(error);
            }
        }
        getPositions();
        getPlayers();

    },[]);

    /* 選手データを取得（登録・更新・削除後にも再取得する） */
    const [players,setPlayers] = useState<Player[] | undefined>(undefined);

    const getPlayers = async()=>{
        try{
            const playerResponse = await fetch(`${API_BASE_URL}/players`);

            if(!playerResponse.ok){
                throw new Error("選手情報を取得できませんでした。");
            }

            const playerResponseData:Player[] = await playerResponse.json();
            setPlayers(playerResponseData);
        }
        catch(error){
            alert(error);
        }
    }

    //選手名検索バーの状態管理
    const [searchPlayer,setSearchPlayer] = useState<string>("");

    const filterPlayer = 
        players?.filter((player)=>player.name.includes(searchPlayer));

    //クエリパラメータ取得
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedId = searchParams.get("player_id");
    const selectedPlayer = players?.find((player) => player.id === Number(selectedId));

    //クエリパラメータのvalueでフォームの値を入力
    useEffect(()=>{

        if(selectedPlayer){
            setInputName(selectedPlayer.name);
            setInputNumber(String(selectedPlayer.uniform_number));
            setInputBatting(selectedPlayer.batting_hand);
            setInputThrowing(selectedPlayer.throwing_hand);
            setInputPositions(selectedPlayer.positions.map((position) => position.id));
            setInputImage(selectedPlayer.profile_image);
        }

    },[selectedPlayer]);

    //スマホ幅タブ切り替え（選手選択時は自動でフォームタブへ）
    const [activeTab, setActiveTab] = useState<"list" | "form">("list");
    const tabBaseClass = "flex-1 py-2.5 text-sm font-bold text-center border-b-2 transition-colors";
    const tabActiveClass = "border-slate-900 text-slate-900";
    const tabInactiveClass = "border-transparent text-gray-400";

    useEffect(()=>{
        if(selectedPlayer){
            setActiveTab("form");
        }
    },[selectedPlayer]);

    //リダイレクトフック
    const navigate = useNavigate();

    /* 選手登録(Player+Position) */
    const [inputName, setInputName] = useState<string>("");
    const [inputNumber, setInputNumber] = useState<string>("");
    const [inputThrowing, setInputThrowing] = useState<string>("");
    const [inputBatting, setInputBatting] = useState<string>("");
    const [inputImage, setInputImage] = useState<string | null>(null);
    const [inputPositions,setInputPositions] = useState<number[]>([]) ;

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const uniformNumber = Number(inputNumber);

        //背番号の整数チェック
        if(inputNumber.trim() === "" || !Number.isInteger(uniformNumber) || uniformNumber < 0){
            alert("背番号は0以上の整数で入力して下さい");
            return;
        }

        //背番号の重複チェック
        const isDuplicateNumber =
            players?.some((player) =>
                player.uniform_number === uniformNumber &&
                player.id !== selectedPlayer?.id
            );

        if (isDuplicateNumber) {
            alert("この背番号は既に使用されています。");
            return;
        }

        //選手登録データ雛形
        const playerData = {
            name: inputName,
            uniform_number: uniformNumber,
            throwing_hand: inputThrowing,
            batting_hand: inputBatting,
            profile_image: inputImage || null,
        }

        if(inputPositions.length === 0){
            alert("ポジションは1つ以上選択してください。");
            return;
        }

        const postPlayer = async () => {

            try {
                let playerId: number;

                if (selectedPlayer) {
                    /* 更新 */
                    const updateData = {
                        ...playerData,
                        is_active: selectedPlayer.is_active,
                    }

                    const playerRequest = await fetch(`${API_BASE_URL}/players/${selectedPlayer.id}`, {
                        method: "PUT",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CSRF-Token": getCsrfToken(),
                        },
                        body: JSON.stringify(updateData),
                    })

                    if (!playerRequest.ok) {
                        const errorData = await playerRequest.json();
                        throw new Error(errorData.detail);
                    }

                    playerId = selectedPlayer.id;

                } else {
                    /* 新規登録 */
                    const playerRequest = await fetch(`${API_BASE_URL}/players`, {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CSRF-Token": getCsrfToken(),
                        },
                        body: JSON.stringify(playerData),
                    })

                    if (!playerRequest.ok) {
                        const errorData = await playerRequest.json();
                        throw new Error(errorData.detail);
                    }

                    const newPlayer = await playerRequest.json();
                    playerId = newPlayer.id;
                }

                /* ポジション登録は新規・更新で共通 */
                const positionRequest = await fetch(`${API_BASE_URL}/players/${playerId}/positions`,{
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify({ position_ids: inputPositions }),
                });

                if(!positionRequest.ok){
                    throw new Error("ポジションが登録できませんでした。");
                }

                await positionRequest.json();

                alert(selectedPlayer ? "更新完了" : "登録完了");
                getPlayers();
                
                if(window.confirm("続けて別の選手を登録しますか？")){
                    setInputName("");
                    setInputNumber("");
                    setInputThrowing("");
                    setInputBatting("");
                    setInputPositions([]);
                    setInputImage(null);
                    setSearchParams({});
                } else {
                    navigate("/admin");
                }
            }
            catch (error) {
                alert(error);
            }
        }
        postPlayer();
    }

    //Formクリア（新規登録ボタン）
    const clearButton = () => {
        setInputName("");
        setInputNumber("");
        setInputThrowing("");
        setInputBatting("");
        setInputPositions([]);
        setInputImage(null);
        setSearchParams({});
    }

    //選手登録削除(is_active=falseで論理削除)
    const handleDelete = () => {
        if(!selectedPlayer)return;
        if (!window.confirm("この選手を削除しますか？")) return;

        //削除データ雛形
        const deleteData = {
            name: inputName,
            uniform_number: Number(inputNumber),
            throwing_hand: inputThrowing,
            batting_hand: inputBatting,
            profile_image: inputImage || null,
            is_active:false
        }

        const deletePlayer = async() => {

            try{
                const deletePlayerRequest = await fetch(`${API_BASE_URL}/players/${selectedPlayer?.id}`,{
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify(deleteData),
                });

                if(!deletePlayerRequest.ok){
                    throw new Error("選手情報が削除できませんでした。");
                }

                await deletePlayerRequest.json();
                alert("選手情報を削除しました。");
                getPlayers();

                if(window.confirm("選手登録を続けますか？")){
                    setInputName("");
                    setInputNumber("");
                    setInputThrowing("");
                    setInputBatting("");
                    setInputPositions([]);
                    setInputImage(null);
                    setSearchParams({});
                } else {
                    navigate("/admin");
                }
                
            } catch(error){
                alert(error)
            }
        };
        deletePlayer();
    }; 

    return (
        <div>
            <Title />
            <div className="w-full max-w-7xl mx-auto my-6 sm:my-10 px-4 sm:px-6">

                {/* スマホ幅（sm未満） */}
                <div className="sm:hidden flex flex-col gap-4">
                    <div className="flex border-b border-gray-200">
                        <button
                            type="button"
                            onClick={() => setActiveTab("list")}
                            className={`${tabBaseClass} ${activeTab === "list" ? tabActiveClass : tabInactiveClass}`}
                        >
                            一覧
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("form")}
                            className={`${tabBaseClass} ${activeTab === "form" ? tabActiveClass : tabInactiveClass}`}
                        >
                            登録・編集
                        </button>
                    </div>

                    {activeTab === "list" ? (
                        <PlayerList
                            players={filterPlayer}
                            setSearchPlayer={setSearchPlayer}
                        />
                    ) : (
                        <PlayerRegisterForm
                            onSubmit={handleSubmit}
                            positions={positions}
                            inputName={inputName} setInputName={setInputName}
                            inputNumber={inputNumber} setInputNumber={setInputNumber}
                            inputThrowing={inputThrowing} setInputThrowing={setInputThrowing}
                            inputBatting={inputBatting} setInputBatting={setInputBatting}
                            inputPositions={inputPositions} setInputPositions={setInputPositions}
                            inputImage={inputImage} setInputImage={setInputImage}
                            clearButton={clearButton}
                            isEditing={!!selectedPlayer}
                            deleteSubmit={handleDelete}
                        />
                    )}
                </div>

                {/* sm以上（既存のレイアウト） */}
                <div className="hidden sm:grid sm:grid-cols-2 sm:gap-14">
                    <PlayerList
                        players={filterPlayer}
                        setSearchPlayer={setSearchPlayer}
                    />
                    <PlayerRegisterForm
                        onSubmit={handleSubmit}
                        positions={positions}
                        inputName={inputName} setInputName={setInputName}
                        inputNumber={inputNumber} setInputNumber={setInputNumber}
                        inputThrowing={inputThrowing} setInputThrowing={setInputThrowing}
                        inputBatting={inputBatting} setInputBatting={setInputBatting}
                        inputPositions={inputPositions} setInputPositions={setInputPositions}
                        inputImage={inputImage} setInputImage={setInputImage}
                        clearButton={clearButton}
                        isEditing={!!selectedPlayer}
                        deleteSubmit={handleDelete}
                    />
                </div>
            </div>
        </div>
    )
};

export default PlayerRegister;