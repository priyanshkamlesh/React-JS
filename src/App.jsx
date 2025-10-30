import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Newpost from "./Pages/Newpost"


const App = () => {

  // console.log(posts);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Newpost" element={<Newpost/>}/>

      </Routes>
    </BrowserRouter>
  )
}

export default App