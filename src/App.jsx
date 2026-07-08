import AddTask from "./components/AddTask";
import Header from "./components/Header";
import ShowTask from "./components/ShowTask";

import './App.css';

export default function App() {
  return (
    <>
    <div className="App">
      <Header />
      <AddTask />
      <ShowTask />
    </div>
    </>
    
  );  
}