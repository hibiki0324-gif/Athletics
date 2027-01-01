import ResultRegisterForm from "../../components/admin/results/ResultRegisterForm";
import ResultList from "../../components/admin/results/ResultList";
import Title from "../../components/admin/results/Title";
import { useEffect, useState } from "react";
import { type BatteryRow, type MatchDetail, type MatchSummary, type MatchTeam } from "../../types/match";
import type { Player } from "../../types/player";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getCsrfToken } from "../../utils/csrf";
import { API_BASE_URL } from "../../utils/api";

function ResultRegister(){

    //リダイレクトフック
    const navigate = useNavigate();

    //ResultList用
    //試合結果一覧取得（登録・更新後にも再取得する）
    const [results,setResults] = useState<MatchSummary[] | undefined>(undefined);

    const getResults = async()=>{
        try{
            const resultRes = await fetch(`${API_BASE_URL}/matches`);
            if(!resultRes.ok){
                throw new Error("試合結果一覧が取得できませんでした。");
            }

            const resultResData:MatchSummary[] = await resultRes.json();
            setResults(resultResData);

        }catch(error){
            alert(error);
        }
    }

    //対戦相手検索機能
    const [searchTeam,setSearchTeam] = useState<string>("");

    const filterTeam = results?.filter((result) => {
        const opponentTeam = result.teams.find((team) => team.team_name !== "アスレチックス");
        return(
            opponentTeam?.team_name.includes(searchTeam)
        )
    });

    //選手・試合データを初回マウント時に取得
    const [players,setPlayers] = useState<Player[] | undefined>(undefined);

    useEffect(()=>{
        const getPlayers = async()=>{
            try{
                const playerRes = await fetch(`${API_BASE_URL}/players`);

                if(!playerRes.ok){
                    throw new Error("選手情報を取得できませんでした。");
                }

                const playerData:Player[] = await playerRes.json();
                setPlayers(playerData);
            }catch(error){
                alert(error);
            }
        }
        getPlayers();
        getResults();

    },[])

    //試合結果入力フォーム用（試合自体の作成・対戦チームの決定は試合日程管理側で行う）
    const [myTeamScore,setMyTeamScore] = useState<number | undefined>(undefined);
    const [awayTeamScore,setAwayTeamScore] = useState<number | undefined>(undefined);
    const [myInnings, setMyInnings] = useState<number[]>([0,0,0,0,0,0,0]);
    const [awayInnings, setAwayInnings] = useState<number[]>([0,0,0,0,0,0,0]);
    const [batteryRow,setBatteryRow] = useState<BatteryRow[] | undefined>(undefined);
    const [pitcherId,setPitcherId] = useState<number | undefined>(undefined);
    const [catcherId,setCatcherId] = useState<number | undefined>(undefined);
    const [entryInning,setEntryInning] = useState<number | undefined>(1);
    const [winPitcherId, setWinPitcherId] = useState<number | undefined>(undefined);
    const [lossPitcherId, setLossPitcherId] = useState<number | undefined>(undefined);
    const [savePitcherId, setSavePitcherId] = useState<number | undefined>(undefined);
    const [selectedMatch,setSelectedMatch] = useState<MatchDetail | undefined>(undefined);

    //sequence_noの自動計算（削除後も重複しないよう、現在の最大値+1で計算）
    const nextSequenceNo =
        batteryRow && batteryRow.length > 0
            ? Math.max(...batteryRow.map((row) => row.sequence_no)) + 1 : 1;

    //+バッテリー交代を追加ボタンイベント（重複チェック→前の行のexit_inningを閉じる→行を追加→フォームを空にする）
    const createBatteryRow = () => {
        //必須チェック：空のまま行を追加できないようにする（+バッテリー交代を追加はtype="button"のためHTMLのrequiredが効かない）
        if(pitcherId === undefined || catcherId === undefined || entryInning === undefined){
            alert("投手・捕手・出場回は必須です。");
            return;
        }

        if(pitcherId === catcherId){
            alert("投手と捕手に同じ選手は選べません。");
            return;
        }

        //範囲チェック
        if(entryInning < 1 || entryInning > 7){
            alert("出場回は1〜7の範囲で入力して下さい。");
            return;
        }

        //出場中（exit_inning未設定）の行があれば、新しい行のentry_inningで退場回を自動で閉じる
        //（投手のみ・捕手のみの交代でも、残留する側は新しい行にそのまま引き継がれる想定）
        const closedBatteryRow =
            (batteryRow ?? []).map((row) => {
                if(row.exit_inning === null){
                    return { ...row, exit_inning: entryInning };
                }
                return row;
            });

        const newRow: BatteryRow = {
            pitcher_id: pitcherId,
            catcher_id: catcherId,
            sequence_no: nextSequenceNo,
            entry_inning: entryInning,
            exit_inning: null,
        };

        setBatteryRow([...closedBatteryRow, newRow]);
        setPitcherId(undefined);
        setCatcherId(undefined);
        setEntryInning(undefined);
    }

    //行削除ボタンイベント
    const deleteBatteryRow = (index: number) => {
        setBatteryRow(batteryRow?.filter((_, i) => i !== index));
    }

    //スマホ幅タブ切り替え（試合選択時は自動でフォームタブへ）
    const [activeTab, setActiveTab] = useState<"list" | "form">("list");
    const tabBaseClass = "flex-1 py-2.5 text-sm font-bold text-center border-b-2 transition-colors";
    const tabActiveClass = "border-slate-900 text-slate-900";
    const tabInactiveClass = "border-transparent text-gray-400";

    useEffect(()=>{
        if(selectedMatch){
            setActiveTab("form");
        }
    },[selectedMatch]);

    //クエリパラメータ取得
    const [searchParams,setSearchParams] = useSearchParams();
    const selectedId = searchParams.get("result_id");

    useEffect(()=>{

        if(!selectedId) {
            setSelectedMatch(undefined);
            return;
        }

        const selectedMatchData = async()=>{
            try{
                const selectedMatchRes = await fetch(`${API_BASE_URL}/matches/${selectedId}`);

                if(!selectedMatchRes.ok){
                    throw new Error("試合情報の取得に失敗しました");
                }

                const selectedMatchResData:MatchDetail = await selectedMatchRes.json();
                setSelectedMatch(selectedMatchResData);
            }catch(error){
                alert(error);
            }
        }

        selectedMatchData();

    },[selectedId]);

    //選択された試合データをフォームの各stateに反映する
    useEffect(()=>{

        if(!selectedMatch) return;

        const myTeam = selectedMatch.teams.find((team)=>team.team_name === "アスレチックス");
        const awayTeam = selectedMatch.teams.find((team)=>team.team_name !== "アスレチックス");

        if(!myTeam || !awayTeam) return;

        //最終スコア
        setMyTeamScore(myTeam.final_score);
        setAwayTeamScore(awayTeam.final_score);

        //イニングスコア
        const myInningsData = selectedMatch.innings.find((team)=>team.team_name === "アスレチックス");
        const awayInningsData = selectedMatch.innings.find((team)=>team.team_name !== "アスレチックス");

        const newMyInnings = [0,0,0,0,0,0,0];
        myInningsData?.innings.forEach((inning)=>{
            newMyInnings[inning.inning_number - 1] = inning.runs;
        });
        setMyInnings(newMyInnings);

        const newAwayInnings = [0,0,0,0,0,0,0];
        awayInningsData?.innings.forEach((inning)=>{
            newAwayInnings[inning.inning_number - 1] = inning.runs;
        });
        setAwayInnings(newAwayInnings);

        //バッテリー(自チーム分のみ、sequence_no順に全行反映)
        const myBatteries = selectedMatch.batteries
            .filter((battery)=>battery.match_team_id === myTeam.id)
            .sort((a,b)=>a.sequence_no - b.sequence_no);

        const convertedBatteryRow:BatteryRow[] = myBatteries.map((battery)=>({
            pitcher_id: battery.pitcher_id,
            catcher_id: battery.catcher_id,
            sequence_no: battery.sequence_no,
            entry_inning: battery.entry_inning,
            exit_inning: battery.exit_inning,
        }));

        setBatteryRow(convertedBatteryRow);

        //責任投手
        const winDecision = selectedMatch.pitching_decisions.find((decision)=>decision.decision === "WIN");
        const lossDecision = selectedMatch.pitching_decisions.find((decision)=>decision.decision === "LOSS");
        const saveDecision = selectedMatch.pitching_decisions.find((decision)=>decision.decision === "SAVE");

        if(winDecision) setWinPitcherId(winDecision.player_id);
        if(lossDecision) setLossPitcherId(lossDecision.player_id);
        if(saveDecision) setSavePitcherId(saveDecision.player_id);

    },[selectedMatch]);

    //フォームを空にする（選択解除）
    const clearButton = () => {
        setMyTeamScore(undefined);
        setAwayTeamScore(undefined);
        setMyInnings([0,0,0,0,0,0,0]);
        setAwayInnings([0,0,0,0,0,0,0]);
        setBatteryRow(undefined);
        setPitcherId(undefined);
        setCatcherId(undefined);
        setEntryInning(1);
        setWinPitcherId(undefined);
        setLossPitcherId(undefined);
        setSavePitcherId(undefined);
        setSearchParams({});
    };

    //試合結果登録・更新機能（対戦チーム・シーズンは試合日程管理で確定済みのものを使う）
    const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if(!selectedMatch) return;

        const myTeam = selectedMatch.teams.find((team)=>team.team_name === "アスレチックス");
        const awayTeam = selectedMatch.teams.find((team)=>team.team_name !== "アスレチックス");

        if(!myTeam || !awayTeam) return;

        //最終イニングとイニング合計の不一致チェック
        const myInningsTotal = myInnings.reduce((sum, runs) => sum + runs, 0);
        const awayInningsTotal = awayInnings.reduce((sum, runs) => sum + runs, 0);

        if (myTeamScore !== myInningsTotal || awayTeamScore !== awayInningsTotal) {
            alert("最終スコアとイニングスコアの合計が一致していません。");
            return;
        }

        //勝利投手と敗戦投手の重複チェック
        if (winPitcherId && winPitcherId === lossPitcherId) {
            alert("勝利投手と敗戦投手に同じ選手は選べません。");
            return;
        }

        //いずれかのチームにイニングスコアが1件もなければ、まだ結果が未登録の試合（アラート文言の切り分け用）
        const hasResult = selectedMatch.innings.some((team)=>team.innings.length > 0);

        const postResult = async() => {

            try{
                //最終スコア登録（team_id・is_homeは既存のまま、スコアのみ更新）
                const matchTeamData = {
                    teams: [
                        {
                            team_id: myTeam.team_id,
                            is_home: myTeam.is_home,
                            final_score: myTeamScore
                        },
                        {
                            team_id: awayTeam.team_id,
                            is_home: awayTeam.is_home,
                            final_score: awayTeamScore
                        },
                    ],
                };

                const matchTeamRequest = await fetch(`${API_BASE_URL}/matches/${selectedMatch.id}/teams`,{
                    method:"PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify(matchTeamData),
                });

                if(!matchTeamRequest.ok){
                    const matchTeamErrorData = await matchTeamRequest.json();
                    throw new Error(matchTeamErrorData.detail);
                }

                const newMatchTeamData:MatchTeam[] = await matchTeamRequest.json();
                const myMatchTeamId = newMatchTeamData.find((team) => team.team_name === "アスレチックス")?.id;
                const awayMatchTeamId = newMatchTeamData.find((team) => team.team_name !== "アスレチックス")?.id;

                //イニングスコア登録
                const inningScoreData = {
                    teams: [
                        {
                            match_team_id: myMatchTeamId,
                            innings: myInnings.map((runs, index) => ({
                                inning_number: index + 1,
                                runs: runs,
                            })),
                        },
                        {
                            match_team_id: awayMatchTeamId,
                            innings: awayInnings.map((runs, index) => ({
                                inning_number: index + 1,
                                runs: runs,
                            })),
                        }
                    ]
                };

                const matchInningsRequest = await fetch(`${API_BASE_URL}/matches/${selectedMatch.id}/innings`,{
                    method:"PUT",
                    credentials: "include",
                    headers:{
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify(inningScoreData),
                });

                if(!matchInningsRequest.ok){
                    throw new Error("イニングスコアの登録ができませんでした。")
                }

                await matchInningsRequest.json();

                //バッテリー登録（自チーム分のみ）
                const matchBatteryData = {
                    match_team_id:myMatchTeamId,
                    batteries: (batteryRow ?? []).map((row)=>({
                        pitcher_id: row.pitcher_id,
                        catcher_id: row.catcher_id,
                        sequence_no: row.sequence_no,
                        entry_inning: row.entry_inning,
                        exit_inning: row.exit_inning,
                    })),
                };

                const matchBatteryRequest = await fetch(`${API_BASE_URL}/matches/${selectedMatch.id}/batteries`,{
                    method:"PUT",
                    credentials: "include",
                    headers:{
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify(matchBatteryData),
                });

                if(!matchBatteryRequest.ok){
                    throw new Error("バッテリー情報が登録できませんでした。");
                }

                await matchBatteryRequest.json();

                //責任投手登録
                const decisions = [];
                if (winPitcherId) decisions.push({ player_id: winPitcherId, decision: "WIN" });
                if (lossPitcherId) decisions.push({ player_id: lossPitcherId, decision: "LOSS" });
                if (savePitcherId) decisions.push({ player_id: savePitcherId, decision: "SAVE" });

                const matchDecisionsData = { decisions };

                const matchDecisionsRequest = await fetch(`${API_BASE_URL}/matches/${selectedMatch.id}/pitching-decisions`,{
                    method:"PUT",
                    credentials: "include",
                    headers:{
                        "Content-Type": "application/json",
                        "X-CSRF-Token": getCsrfToken(),
                    },
                    body: JSON.stringify(matchDecisionsData),
                });

                if(!matchDecisionsRequest.ok){
                    throw new Error("責任投手が記録できませんでした。")
                }

                await matchDecisionsRequest.json();
                alert(hasResult ? "試合結果を更新しました。" : "試合結果を登録しました。");
                getResults();
                
                if(window.confirm("試合結果登録を続けますか？")){
                    clearButton();
                } else {
                    navigate("/admin");
                }

            }catch(error){
                alert(error);
            }
        }
        postResult();

    }

    return(
        <div>
            <Title />
            <div className="w-full max-w-7xl mx-auto my-6 sm:my-10 px-4 sm:px-6">

                {/* スマホ幅（sm未満） */}
                <div className="sm:hidden flex flex-col gap-4">
                    <div className="flex border-b border-gray-200">
                        <button type="button" onClick={() => setActiveTab("list")}
                            className={`${tabBaseClass} ${activeTab === "list" ? tabActiveClass : tabInactiveClass}`}>
                            一覧
                        </button>
                        <button type="button" onClick={() => setActiveTab("form")}
                            className={`${tabBaseClass} ${activeTab === "form" ? tabActiveClass : tabInactiveClass}`}>
                            登録・編集
                        </button>
                    </div>

                    {activeTab === "list" ? (
                        <ResultList
                            results={filterTeam}
                            setSearchTeam={setSearchTeam}
                        />
                    ) : (
                        <ResultRegisterForm
                            onSubmit={handleSubmit}
                            clearButton={clearButton}
                            selectedMatch={selectedMatch}
                            results={results}
                            players={players}
                            myTeamScore={myTeamScore}
                            setMyTeamScore={setMyTeamScore}
                            awayTeamScore={awayTeamScore}
                            setAwayTeamScore={setAwayTeamScore}
                            myInnings={myInnings}
                            setMyInnings={setMyInnings}
                            awayInnings={awayInnings}
                            setAwayInnings={setAwayInnings}
                            batteryRow={batteryRow}
                            pitcherId={pitcherId}
                            setPitcherId={setPitcherId}
                            catcherId={catcherId}
                            setCatcherId={setCatcherId}
                            entryInning={entryInning}
                            setEntryInning={setEntryInning}
                            createBatteryRow={createBatteryRow}
                            deleteBatteryRow={deleteBatteryRow}
                            winPitcherId={winPitcherId}
                            setWinPitcherId={setWinPitcherId}
                            lossPitcherId={lossPitcherId}
                            setLossPitcherId={setLossPitcherId}
                            savePitcherId={savePitcherId}
                            setSavePitcherId={setSavePitcherId}
                        />
                    )}
                </div>

                {/* sm以上（既存のレイアウト） */}
                <div className="hidden sm:grid sm:grid-cols-[1fr_2fr] sm:gap-14">
                    <ResultList
                        results={filterTeam}
                        setSearchTeam={setSearchTeam}
                    />
                    <ResultRegisterForm
                        onSubmit={handleSubmit}
                        clearButton={clearButton}
                        selectedMatch={selectedMatch}
                        results={results}
                        players={players}
                        myTeamScore={myTeamScore}
                        setMyTeamScore={setMyTeamScore}
                        awayTeamScore={awayTeamScore}
                        setAwayTeamScore={setAwayTeamScore}
                        myInnings={myInnings}
                        setMyInnings={setMyInnings}
                        awayInnings={awayInnings}
                        setAwayInnings={setAwayInnings}
                        batteryRow={batteryRow}
                        pitcherId={pitcherId}
                        setPitcherId={setPitcherId}
                        catcherId={catcherId}
                        setCatcherId={setCatcherId}
                        entryInning={entryInning}
                        setEntryInning={setEntryInning}
                        createBatteryRow={createBatteryRow}
                        deleteBatteryRow={deleteBatteryRow}
                        winPitcherId={winPitcherId}
                        setWinPitcherId={setWinPitcherId}
                        lossPitcherId={lossPitcherId}
                        setLossPitcherId={setLossPitcherId}
                        savePitcherId={savePitcherId}
                        setSavePitcherId={setSavePitcherId}
                    />
                </div>
            </div>
        </div>
    )
};

export default ResultRegister;
