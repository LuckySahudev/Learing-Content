\\ DOM => Document Object Model

    => Three Musketeers of Web Dev
    html => hyper text markup language 
    css => cascading style sheet
    js => logic

window -> is a globle object we use them by default . like alert , console.log() etc;

What is DOM ? 
-> When a web page is loaded , the browser creates a Document Object Model (DOM) fo tha page .

console.dir() -> use to print object 
console.log() -> use to print html

DOM Manipulation -> 

    1. document.getElementById("112");
    2. document.getElementByClassName("className");   // return a htmlcollection like array 
    3. document.getElementByTagName("p");
    4. document.querySelector(".container");

    Properties ->
    1. tagName : return teg for element node.
    2. innerText : return the text content of the element and all its children
    3. innerHtml : returns the plain text or HTML contents in the element 
    4. textContent : return textual content even for hidden elements.
    5. className[] : This means there are more then two element have same clase and [0],[1],[2] use to select first class element , second class element , third class element .
    6. children[] : access the child of the perent container . 
    7. firstChild : return the first child of any html tag   // it gives that thing which is present in a childnode in a element
    8. lastChild : return the last child of any html tag     // same as firstchild
    9. firstElementChild : return first child of any html tag or element.  // pure what you want
    10. lastElementChild : return last child of any html tag or element.  // pure what you want


Note : When the children[] is show the empty means the script is loaded before the DOM is created so add Eventlistener -> DOMContentLoaded