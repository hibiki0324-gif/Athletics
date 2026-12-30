
import ResultPage from "../../components/results/ResultPage";
import ResultCard from "../../components/results/ResultCard";
import ResultFilter from "../../components/results/ResultFilter";
import Summary from "../../components/results/Summary";
import Title from "../../components/results/Title";
import { type MatchSummary, type Season } from "../../types/match";
import { useEffect, useState } from "react";
import { getMatchResult } from "../../utils/matchResult";
import { API_BASE_URL } from "../../utils/api";

function Result(){

    const [seasons,setSeasons] = useState<Season[] | undefined>(undefined);

    useEffect(()=>{

        const getSeasons = async()=>{
            try{
                const resSeason = await fetch(`${API_BASE_URL}/seasons`);

                if(!resSeason.ok){
                    throw new Error("シーズン情報の取得に失敗しました。");
                }

                const resSeasonData:Season[] = await resSeason.json();
                setSeasons(resSeasonData);

            } catch(error){
                alert(error)
            }
        }
        getSeasons();
    },[])

    //resultは全ての試合を表示するボタンの状態でも使用
    const [result,setResult] =useState<MatchSummary[] | undefined>(undefined);
    const [isLoading,setIsLoading] = useState<boolean>(true);
    useEffect(()=>{

        const fetchMatch = async()=>{
            try{
                const response = await fetch(`${API_BASE_URL}/matches`);

                if(!response.ok){
                    throw new Error("試合情報の取得に失敗しました。");
                }

                const data:MatchSummary[] = await response.json();
                setResult(data);
            }
            catch(error){
                alert(error);
            }
            finally{
                setIsLoading(false);
            }
        };

        fetchMatch();

    },[])

    //フィルター・ソート機能の状態管理
    const [statusFilter,setStatusFilter] = useState<"all"|"WIN"|"LOSE"|"DRAW">("all");
    const [sortOrder,setSortOrder] = useState<"new"|"old">("new")
    const [currentPage, setCurrentPage] = useState<number>(1);

    //statusFilter・sortOrderが変わったら、存在しないページを見たままにならないよう1ページ目に戻す
    useEffect(()=>{
        setCurrentPage(1);
    },[statusFilter, sortOrder]);

    //statusFilterに応じて表示用の配列をその場で計算（resultは元データのまま保持する）
    const filteredResult =
        result?.filter((match)=>statusFilter === "all" || getMatchResult(match) === statusFilter);

    //new,oldでソートする
    const resultsOrder =
        filteredResult?.slice().sort((a,b)=>
            sortOrder === "new"
                ? b.match_date.localeCompare(a.match_date)
                : a.match_date.localeCompare(b.match_date)
        );

    //ページの表示制限を5件に設定し、合計件数を切り上げで計算
    const PAGE_SIZE = 5;
    const totalPages = 
        Math.ceil((resultsOrder?.length ?? 0)/PAGE_SIZE);

    const pagedResult = 
        resultsOrder?.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    return(
        <div className="flex flex-col gap-8">
            <Title />
            <div className="flex flex-col gap-8 px-4 sm:px-0">
                <Summary
                    seasons={seasons}
                    result={result}
                />
                <ResultFilter
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                    sortOrder={sortOrder}
                    setSortOrder={setSortOrder}
                />
                <ResultCard
                    result={pagedResult}
                    isLoading={isLoading}
                />
                <ResultPage
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPages={totalPages}
                />
            </div>
        </div>
    )
};

export default Result;
