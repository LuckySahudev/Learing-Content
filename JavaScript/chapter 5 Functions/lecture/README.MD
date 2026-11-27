Function ->> functions are block of code which is use to perform specific task .

Function Defination ->

    function functionName(){
        // body of function
    }
    function functionName(para1,para2,....){
        // body of function
    }

    Arrow funtions => Compact way and use variable to store funtion

    const functionName = ()=>{
        // body of funtion
    }
    const functionName = ( para1,para2,...)=>{
        // body of funtion
    }
    // usually use for small functions . 

Function Call ->    functionName ();
    
Methods -> Methods are function which is bind with a object 
    
Array Methods :- 

    1. forEachloop() -> operation on each element 
    syntex -> 
        arr.forEach((value , idx , arr) =>{
            // body of the method.
        })
            
    2. Map -> Create a new array with the resuls of some operation. Tehe value its callback  returns are used to form a new array
    syntex -> 
        arr.map((value)=>{
            // body of the method.
        })

    3. Filter -> Create a new array of elements that give true for a condition / filter . 
    Eg : all even elements.
    syntex -> 
        arr.filter((val)=>{
            // body of the method .
        })
    
    4. Reduce -> Perform some opeations & reduces the array to a single value . it returns that single value 
    syntex -> eg

        arr.redurce((previous , current)=>{
            return previous + current;
        })






CallbackFunction ->  Here , it is a function to execute for each element in the array
                 -> if any function has callback or return a function so fuction is called higher order function.  



Created parameter  are Local variables of funtions, They are block scope . 
NaN -> Not a Number 