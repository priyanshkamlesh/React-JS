
import { useState } from "react";
import Home from "./pages/Home";
import Loader from "./components/Loader";

const App = () => {

  const [ loading , setLoading ] = useState(false)

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false),2000);
  }

  return (
    <div>
      <div>{
        loading ? <Loader /> : <Home 
        handleClick = {handleClick}
        />       
        }
        
      </div>
    </div>
  )
}

export default App
