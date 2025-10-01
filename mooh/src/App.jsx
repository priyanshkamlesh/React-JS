import {useState} from "react";

const App = () => {

  const [first, setfirst] = useState(0);

  const hit = 0;
  
  function countincrement(){
    setfirst(first + 1 , hit + 1);
  }

  function countdecrement(){
    setfirst(first - 1 ,hit + 1);
  }


  return (
    <>
      <div className="flex justify-center align-middle ">
        <div className="p-8 bg-cyan-950 mt-50 rounded-full flex gap-5 justify-center items-center">
          <div className="h-2 w-2 animate-ping bg-amber-200  "></div>
          <div className="h-2 w-2 animate-ping bg-amber-200 "></div>
          <div className="h-2 w-2 animate-ping bg-amber-200 "></div>
          <div className="h-2 w-2 animate-ping bg-amber-200 "></div>
          <div className="h-2 w-2 animate-ping bg-amber-200 "></div>
        </div>
      </div>
    </>
  )
}

export default App