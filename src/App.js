import './App.css';
import Alert from './components/Alert.js';
import Navbar from './components/Navbar.js'
import TextForm from './components/TextForm.js'   

import React from "react";


import { useState } from 'react';
function App() { 
  
  const [mode, setmode] = useState("light");
  
const [alert, setalert] = useState({ msg: "Welcome!", type: "success" });

   const showalert =(message, type)=>{
     setalert({
      msg:message,
      type:type
     })
       setTimeout(() => {
    setalert(null);
  }, 1500);
   }

  const togglemode =()=>{
    if(mode === 'light'){
      setmode('dark');
      document.body.style.backgroundColor ="#526150";
    showalert("Dark mode has been enabled", "success")
    }
    else{
      setmode('light');
      document.body.style.backgroundColor = "white";
   
    showalert("Light mode has been enabled", "success")
    }
  }
  return (
   <  >
   
    <Navbar title="Perennail" mode={mode} togglemode={togglemode}/>
    <Alert alert={alert} ></Alert>
      <div className='container' >  
               
             <TextForm
                    heading="Enter the text below"
                    mode={mode}
                    togglemode={togglemode}
                    showalert={showalert}
                    setalert={setalert}
                  />
   
    </div>

 </>
  );
}

export default App;
