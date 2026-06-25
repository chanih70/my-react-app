import { createRoot } from 'react-dom/client'

function getMoney(won){
    return won * 340000;
}

function Money(){
    const style = "title";
    const myFunc = () => {
            alert("룰루랄라");
    }
    const style_1 = {
       color : "red",
       fontSize : "3rem",
       backgroundColor : "gray",
       fontWeight : "700"
    }

    return(
        <>
            <h1 className = {style}>
                저는 삼성전자 주식을
            </h1>
            <p  className = "sub">
                {getMoney(20)}에 매수하였어요!! 오늘 상한가라 기분이 좋아요^^
            </p> 
            <button  onClick = {myFunc} disabled={false}>눌러봐요~</button> 
            <br></br>      
            <span style = {style_1}>
                이 강의 좋아요!! (수정버전)..
            </span>
        </>
    )

}

createRoot(document.getElementById('root')).render(
    <Money />

)