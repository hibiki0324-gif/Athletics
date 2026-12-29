import { useEffect, useState } from "react";
import { API_BASE_URL } from "../utils/api";

type MatchTeam = {
    id: number;
    team_id: number;
    team_name: string;
    is_home: boolean;
    final_score: number;
};

export type Match = {
    id: number;
    season_id: number;
    match_date: string;
    start_time: string;
    venue: string | null;
    teams: MatchTeam[];
};

function useNextMatch() {
    const [nextMatch, setNextMatch] = useState<Match | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchNextMatch = async () => {
            try {
                setLoading(true);
                setError(false);

                const response = await fetch(
                    `${API_BASE_URL}/matches`
                );

                if (!response.ok) {
                    throw new Error("試合日程の取得に失敗しました");
                }

                const matches: Match[] = await response.json();

                // 現在日時を基準に、これから開催される試合を抽出
                const now = new Date();

                const upcomingMatches = matches
                    .filter((match) => {
                        const matchDateTime = new Date(
                            `${match.match_date}T${match.start_time}`
                        );

                        return (
                            !Number.isNaN(matchDateTime.getTime()) &&
                            matchDateTime >= now
                        );
                    })
                    .sort((a, b) => {
                        const dateA = new Date(
                            `${a.match_date}T${a.start_time}`
                        ).getTime();

                        const dateB = new Date(
                            `${b.match_date}T${b.start_time}`
                        ).getTime();

                        return dateA - dateB;
                    });

                setNextMatch(upcomingMatches[0] ?? null);
            } catch (err) {
                console.error("試合日程の取得エラー:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchNextMatch();
    }, []);

    return { nextMatch, loading, error };
}

export default useNextMatch;
