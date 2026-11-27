1. useState 
    -> useState is a hook 
    -> useState is use to help states 
    -> after the change in usestate browser compare the previous and new page
    -> after the comparision only changed element is re render 
    
    1. import 

        import {useState} from "react";
    
    2. deleration 

        const [ name , setName ] = useState('value');
    
    3. changing value 

        setName('newValue');

        -> it done inside any callback or any funtion
        -> generally it trigger after any event happens 

        




· useState deep dive
· Updating state correctly (objects, arrays, immutability)
. Batch updates in React
. Event handling with state
