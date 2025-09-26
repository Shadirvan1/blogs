import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

function Home (){
    const navigate = useNavigate();
const [blog,setBlog]=useState({title:"",body:""});


const handleSubmit=(e)=>{
    e.preventDefault()
     const oldBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
const updatedBlogs = [...oldBlogs, blog];
 localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
 setBlog({ title: "", body: "" });
navigate("/blog")
}

return(<form onSubmit={handleSubmit}>
    <h1>Title</h1>
<input type='text'
value={blog.title}
placeholder='blog heading'
onChange={(e)=>setBlog({...blog,title:e.target.value})}
required
/>
 <h1>content</h1>
 <textarea
value={blog.body}
required

 placeholder='content'
 onChange={(e)=>setBlog({...blog,body:e.target.value})} />

<button type='submit'>Submit</button>
</form>

)

}
export default Home