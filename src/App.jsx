import "./App.css";
import Navbar from "./components/Navbar";
import Card from "./cards/Cards";
import blogData from "./data";
import { useState } from "react";

function App() {
let [data,setData] = useState([...blogData])



  return (
    <>
      <Navbar />

      <div className="cards-container">
      {data.map((blogData)=>(
        <Card title={blogData.title}
         description={blogData.description} 
        author={blogData.author}
         data={blogData.date}
         />

      ))}

  
      </div>
    </>
  );
}

export default App;
