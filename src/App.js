import React,{useState} from 'react';
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Main from './views/Main';
import Reg from './views/Reg';
import Log from './views/Log';
import Mess from './views/Mess';
import Admin from './views/Admin';

function App() {

const [page,setPage]=useState('Main')
const Pages ={

  Main:<Main  setPage ={setPage}/>,
  Reg:<Reg/>,
  Admin:<Admin/>,
  Log:<Log setPage ={setPage} />,
  Mess:<Mess/>

}



  return (
    <div className="App">
<Header  />
<Nav  setPage ={setPage}/>
{Pages[page]}
<Footer/>



     
    </div>
  );
}

export default App;
