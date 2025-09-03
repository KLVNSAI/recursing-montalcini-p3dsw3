
import { useEffect, useState } from "react"
import styles from "./Bookfinder.module.css"

export default function Bookfinder(){

const [info,setInfo]=useState("")
const [datas,setDatas]=useState([])
const [error,setError]=useState()

function finding(){ 
  
     fetch(`https://openlibrary.org/search.json?title=${info}`)
  .then(res=>res.json())
  .then(data=>{
      console.log(data.docs)
       setDatas(data.docs)
})
}

return(
        <>
        <h1 id="heading" >BOOK FINDER</h1>
        <input type="search" placeholder="search book here" onChange={(e)=>setInfo(e.target.value) && finding()} onKeyDown={(e)=>e.key==="Enter" && finding()}/>
        <button id={styles.finding} onClick={finding}>Search</button>
       
        <div id={styles.cardgrid}>
            {
                datas.map((item)=>(
                    <div key={item}>
                       <div id={styles.card}>
                         <div>AUTHOR:{item.title}</div>
                    <div id={styles.one}>AUTHOR NAME: {item.author_name}</div>
                    <div id={styles.one}>year of publish: {item.first_publish_year}</div>
                    <div id={styles.one}>LANUAGE: {item.language}</div>
                       </div>
                      
                    </div>
                ))
            }
        </div>
        </>
    )
}