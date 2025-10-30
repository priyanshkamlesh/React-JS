import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Movies from "./Pages/Movies";
import Tv from "./Pages/Tv";
import Section from "./Pages/Section";
import Details from "./Pages/Details";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/Tv" element={<Tv/>}/>
        <Route path="/movie/:id" element={<Section/>}/>
        <Route path="/tv/:id" element={<Details />}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
