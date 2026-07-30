import React, { useState } from 'react'

const App = () => {



  const [num , setNum] = useState(0);
  function increase(){
    setNum(num+1);
  }
  function decrease(){
    setNum(num-1);
  }
  function increaseBy5(){
    setNum(num+5);
  }



  const[obj, setObj] = useState({"name":"lucky","age":19});
  function clicked(){
    let newObj = {...obj};
    newObj.name = "Aman";
    newObj.age = 18;
    setObj(newObj);
  }


  const[arr, setArr] = useState([10,20,30,40]);
  function clicked2(){
    let newArr = [...arr];
    newArr.shift();
    setArr(newArr);
  }


  const[num2 , setNum2] = useState(0);
  function clicked3(){
    console.log(num2);
    
    // Not work because asyncronus behaviour 
    // setNum(num+1);
    // setNum(num+1);
    // setNum(num+1);

    setNum2(prev => (prev+1));
    setNum2(prev => (prev+1));
    setNum2(prev => (prev+1));
    console.log(num2)
  }






  return (
    <>

    <div className='container'>
      <div className="digit">{num}</div>
      <div>
        <button onClick={decrease} >Decreasing</button>
        <button onClick={increase} >Increasing</button>
        <button onClick={increaseBy5} >Increasing by 5</button>
      </div>  
    </div>

    <div className="container2">
      {obj.name} {obj.age}
      <button onClick={clicked}> click </button>
    </div>

    <div className="container2">
      {arr}
      <button onClick={clicked2}> click </button>
    </div>


    <div className="container2">
      <button onClick={clicked3}> click </button>
    </div>

    </>
  )
}

export default App
