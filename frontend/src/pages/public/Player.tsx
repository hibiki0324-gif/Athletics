import { useEffect, useState } from "react";
import PlayerCard from "../../components/players/PlayerCard";
import Title from "../../components/players/Title";
import type { Player as PlayerType } from "../../types/player";
import { API_BASE_URL } from "../../utils/api";

function Player() {
    const [players, setPlayers] = useState<PlayerType[] | undefined>(undefined);

    useEffect(() => {
        fetch(`${API_BASE_URL}/players`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("選手情報の取得に失敗しました");
                }
                return response.json();
            })
            .then((data: PlayerType[]) => {
                setPlayers(data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    return (
        <>
            <Title />
            <PlayerCard players={players} />
        </>
    );
}

export default Player;