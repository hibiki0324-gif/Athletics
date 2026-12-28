import { useEffect, useState } from "react";
import ResultDetailCard from "../../components/results/ResultDetailCard";
import type { MatchDetail } from "../../types/match";
import { useParams } from "react-router-dom";
import { API_BASE_URL } from "../../utils/api";

function ResultDetail(){

    const {id} = useParams<{id:string}>();
    const [result,setResult] = useState<MatchDetail | undefined>(undefined);
    const [isLoading,setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchMatchDetail = async()=>{
            try{
                const response = await fetch(`${API_BASE_URL}/matches/${id}`);

                if(!response.ok){
                    throw new Error("試合情報の取得に失敗しました。")
                }

                const data:MatchDetail = await response.json()
                setResult(data);
            }
            catch(error){
                alert(error);
            }
            finally{
                setIsLoading(false);
            }
        }
        fetchMatchDetail();
    },[id])
    
    return(
        <>
            <ResultDetailCard result={result} isLoading={isLoading}/>
        </>
    )
};

export default ResultDetail;