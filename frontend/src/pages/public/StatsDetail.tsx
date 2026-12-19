import { useEffect, useState } from "react";
import type { SeasonBattingStat } from "../../types/stats";
import type { MatchSummary, Season } from "../../types/match";
import StatsDetailTable from "../../components/stats/StatsDetailTable";

function StatsDetail() {

    const [seasons, setSeasons] = useState<Season[] | undefined>(undefined);
    const [seasonIsLoading, setSeasonIsLoading] = useState<boolean>(true);

    const [matches,setMatches] = useState<MatchSummary[] | undefined>(undefined);

    useEffect(()=>{

        const getData = async()=>{
            try{
                const seasonRes =await fetch(`http://localhost:8000/seasons`);
                const matchRes = await fetch(`http://localhost:8000/matches`);

                if(!seasonRes.ok || !matchRes.ok){
                    throw new Error("データが取得できませんでした")
                }

                const seasonData: Season[] = await seasonRes.json();
                const matchData:MatchSummary[] = await matchRes.json();

                setSeasons(seasonData);
                setMatches(matchData);
            }
            catch(error){
                alert(error)
            }
            finally{
                setSeasonIsLoading(false);
            }
        }
        getData();

    },[])
    //selectフォームで選択したシーズンを取得
    const [selectedSeasonId, setSelectedSeasonId] = useState<number | undefined>(undefined);

    //取得後、初期状態にセレクトフォームを戻す
    useEffect(() => {
        if (seasons && seasons.length > 0) {
            setSelectedSeasonId(seasons[0].id);
        }
    }, [seasons]);

    const [stats, setStats] = useState<SeasonBattingStat[] | undefined>(undefined);
    const [statsIsLoading, setStatsIsLoading] = useState<boolean>(true);

    useEffect(()=>{

        if (!selectedSeasonId) return;

        const fetchBattingStat = async()=>{
            setStatsIsLoading(true);
            try{
                const statsRes = await fetch(`http://localhost:8000/seasons/${selectedSeasonId}/batting-stats`)

                if(!statsRes.ok){
                    throw new Error("打撃成績情報が取得できません。");
                }

                const statsData:SeasonBattingStat[] = await statsRes.json();
                setStats(statsData);
            }
            catch(error){
                alert(error);
            }
            finally{
                setStatsIsLoading(false);
            }
        }
        fetchBattingStat();
    },[selectedSeasonId]);


    return (
        <>
            <StatsDetailTable
                seasons={seasons}
                matches={matches}
                seasonIsLoading={seasonIsLoading}
                selectedSeasonId={selectedSeasonId}
                onChangeSeasonId={setSelectedSeasonId}
                stats={stats}
                statsIsLoading={statsIsLoading}
            />
        </>
    )
};

export default StatsDetail;