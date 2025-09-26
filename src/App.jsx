import React from "react";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from "./home";
import Blog from "./blog";
import BlogDetails from "./blogdetails";



function App() {
  return(
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />}/>
<Route path="/blog" element={<Blog />}/>
<Route path="/blogdetails/:id" element={<BlogDetails />}/>

</Routes>

</BrowserRouter>

  )
}
 export default App
