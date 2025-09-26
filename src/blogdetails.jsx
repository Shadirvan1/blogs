import React from "react";
import { useNavigate } from "react-router-dom";

export default function BlogDetails(){
const navigate = useNavigate();
const title = localStorage.getItem('bloghead')
const body = localStorage.getItem('blogbody')

const home=()=>{
    navigate("/")
}


    return(<>
<div>
<h1>{title}</h1>
<p>description : {body}</p>
</div>
<br />
<br />
<br />
<button onClick={home}>Create new blog</button>
</>

    )
    

}