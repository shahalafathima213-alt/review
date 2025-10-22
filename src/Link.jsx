import { useState,useEffect } from "react";
import User from "./User";

function Link() {
    const[name,setName]=useState([])
    useEffect(()=>{
        {
            fetch("https://jsonplaceholder.typicode.com/users")
            .then((a)=>a.json())
            .then((b)=>setName(b))
            // .then((a)=>a.json())
            // .then((b)=>setName(b))
        }
    },[])
    // console.log("name is:",name)
  return (
    <div>
       <User a={name}/>
    
    </div>
  )
}

export default Link;
