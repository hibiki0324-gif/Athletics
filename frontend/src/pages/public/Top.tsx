import MainVisual from "../../components/top/MainVisual"
import News from "../../components/top/News";
import NextGame from "../../components/top/NextGame";

function Top(){
    return(
        <>
            <MainVisual />
            <div className="w-full mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 my-6 sm:my-10 px-4 sm:px-0">
                <NextGame />
                <News />
            </div>
        </>
    )
};

export default Top;