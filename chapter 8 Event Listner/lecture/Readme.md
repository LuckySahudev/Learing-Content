Events in js
The change in the state of an object is known as an Event
Events are fired to notify code of "interedting changes" that may affect code execution.

1. Mouse event (click, dblclick, mouseover ,mouseenter,  mouseleave etc.);
2. keyboard events (keypress, keyup , keydown);
3. form event (submit);
4. Print event & many more;
5. button evetn (onclick , ondbclick)

\\ type of handling of event 
    1. inline handling
    2. js node.event = ()=> {   // handler }
    3. Event Listners 

    Event Object -> It is a special object that has details about the event.
    All evetn handlers have access to the event Object's properties and methods.

    syntex to use event object 
    node.evetn = (e)=>{
        // evetn handler 
    }

    Event attributes ->
    e.target : give the element which is clicked
    e.type : gives the type of evetn . eg : click , dblclick etc
    e.clientX , e.clintY : gives the codinate of event thing. 


3. Event Listeners 
    1. node.addEventListener( event , callback);
    2. node.removeEventListener( event , callback);
