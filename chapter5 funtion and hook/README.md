1. function creation 
    -> funtion creation is just like js 
    -> It support both type of declearation with function key , or with arrow 
  

2. function call 
    1. function call as variable name 
        ex:-
          onclick="{funtionName}"
        
        -> It will call function but not able to pass variable 

    2. function inside the callback
        ex:- 
          onclick="{()=>{
            // function body
          }}"


    3. function call inside the callback
        ex:- 
          onclick="{()=>{
            functionName(para)
          }}"

    -> 3rd type is use mejorly 