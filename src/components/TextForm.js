import React, {useState} from "react";

export default function Textform(props){
 const handleUpClick =()=>{
  let newtext = text.toUpperCase();
  setText(newtext)
  props.showalert("Text Convet in uppercase", "success")
  }
  const handleLoClick =()=>{
    let newtext = text.toLowerCase();
    setText(newtext)
     props.showalert("Text Convet in Lowercase", "success")
  }
  const handleseClick =()=>{
    let newtexts = text.toLowerCase();
    let newtext = newtexts.charAt(0).toUpperCase() + newtexts.slice(1);
    setText(newtext)
     props.showalert("Text clear", "success")
  }
  const handlecapClick =()=>{
  let newtext = text.toLowerCase().split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  setText(newtext)
   props.showalert("Text Convet in capatalize", "success")
  }
  
  const handleinverseClick =()=>{
   let newtext = text.split("").map((char) =>char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()).join("");
     setText(newtext)
  }
  const handleReserseClick =()=>{
    let newtext = text.split("").reverse().join("");
    setText(newtext)
  }
  const handleClearClick =()=>{
    let newtext = '';
    setText(newtext)
  }
  const handleOnChange =(event)=>{
  setText(event.target.value)
  }
  const [text, setText] = useState('');
    return(
     <> 
  
        <div className="container my-3" style={{backgroundColor: props.mode ==='dark'?'#526150':'white'}}>
            <h2 style={{color: props.mode === 'dark'?'white':'black'}}>{props.heading}</h2>
            <div className="mb-3">
                <textarea className="form-control" value={text} style={{backgroundColor: props.mode ==='dark'?'grey':'white',color: props.mode === 'dark'?'white':'black'}} onChange={handleOnChange} id="myBox" row="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={handleseClick}>Sentence case</button>
            <button className="btn btn-primary mx-1" onClick={handleUpClick}>Covert to uppercase</button>
            <button className="btn btn-primary mx-1" onClick={handleLoClick}>Covert to lowercase</button>
            <button className="btn btn-primary mx-1" onClick={handlecapClick}>Capitalized case</button>
            <button className="btn btn-primary mx-1" onClick={handleinverseClick}>Inverse case</button>
            <button className="btn btn-primary mx-1" onClick={ handleReserseClick}>Reserse case</button>
            <button className="btn btn-primary mx-1" onClick={handleClearClick}>Clear</button>
        </div>
        <div className="contaner my-3">
          <h3 style={{color: props.mode === 'dark'?'white':'black'}}>Your text Summary</h3>
          <p style={{color: props.mode === 'dark'?'white':'black'}}>{text.split(" ").length} words and {text.length} chracters</p>
          <h3 style={{color: props.mode === 'dark'?'white':'black'}}>Prev of text</h3>
          <p style={{color: props.mode === 'dark'?'white':'black'}}><b>{text}</b></p> 
        </div>
     </>   
    )

}