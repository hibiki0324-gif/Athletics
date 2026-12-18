
import type { MatchSummary } from "../types/match";

//試合の勝敗を返す共通関数
export function getMatchResult(match: MatchSummary): "WIN" | "LOSE" | "DRAW" | null {

    const myTeam = match.teams.find((team)=>team.team_name === "アスレチックス");
    const awayTeam = match.teams.find((team)=>team.team_name !== "アスレチックス");

    if(!myTeam || !awayTeam) return null;

    if(myTeam.final_score > awayTeam.final_score){
        return "WIN";
    } else if(myTeam.final_score < awayTeam.final_score){
        return "LOSE";
    } else {
        return "DRAW";
    }
}