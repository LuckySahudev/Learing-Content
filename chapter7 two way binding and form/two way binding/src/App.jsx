import React from 'react'
import { useState } from 'react';

const App = () => {

  const [text,setText] = useState("");

  function actOnSubmit(e){

    e.preventDefault();

    console.log("Form is Submitted by",text);

    setText("");
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        actOnSubmit(e);
      }} >
        <input 
        type="text" 
        value={text}
        placeholder='Enter Your Name'
        onChange={(e)=>{
          setText(e.target.value);
        }}
        />
        <input type="submit" />
      </form>
    </div>
  )
}

export default App
