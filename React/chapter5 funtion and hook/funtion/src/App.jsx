import React from 'react'

const App = () => {
  const singleClick = ()=>{
    console.log("Button is clicked");
  }
  const doubleClick = ()=>{
    console.log("Button is double clicked");
  }
  const mouseEnter = ()=>{
    console.log("Mouse is Entered");
  }
  const changing = (e)=>{
    console.log(e.target.value);
  }
  return (
    <div className='container'>
      
      <input onChange={(e)=>{
        changing(e);
      }}
      type="text" />

      <button 
      onClick={singleClick} 
      onDoubleClick={doubleClick} 
      onMouseEnter={mouseEnter}
      >click Me</button>

    </div>
  )
}

export default App
