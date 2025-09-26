import React from "react";
import { useNavigate } from "react-router-dom";

function Blog(){
const navigate = useNavigate()


  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
   const details = (id) => {
    navigate(`/blogdetails/${id}`);
  };

const title = localStorage.getItem('bloghead')

return(
    <>
<div>
<h1>if you want more details click the title</h1>

{
blogs.length === 0 ? (<p>create one blog</p>):(blogs.map((b)=>
<div key={b.id}>

<span 
style={{color:"red",fontSize:"80px"}}
onClick={()=>details(b.id)}>{b.title}</span>

</div>
    )
)

}






</div>
</>
)
}
export default Blog