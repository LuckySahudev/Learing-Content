import React from 'react'

const App = () => {

  function act(e){
    e.preventDefault();
    console.log("Form Submmited.")
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        act(e);
      }}>
        <input type="text" placeholder='Enter your name ' />
        <input type="submit" />
      </form>
    </div>
  )
}

export default App
