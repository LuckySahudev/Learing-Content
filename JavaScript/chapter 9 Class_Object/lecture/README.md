Prototype in js 
    -> A java script object is an entity having state and behavior (propertyes and method).
    -> JS objects have a special property called prototype.\

    -> We can set prototype using__ proto__

1. object 
    1. Ways to create a object 
        1. by direct create class wihout Class

            syntex :- 
            const student = {
                fullName : "lucky sahu",
                age : 19
                function_name : funtion(){
                    // funtion defintaion 
                }
            }

        2. by the help of class 

            syntex:-
            let object_name = new class_name();

            -> it will create a object of class 


    2. Protoype 
        -> We can make any object to the proto type of another object 
        syntex:-

            ob1.__proto__ = ob2;
            -> ob1 will the object which will want to have a prototype of ob2 ;


    NOTE:  
        -> All object have Prototype pridifinde , and all prototype have different type of methods 
        -> all datatype also have prototype


2. class
    -> Class is a program-code template or blue-print for creating objects.
    -> In js the class is used to make object of same type in bulk. 
    -> Those objects will have some state (variable) & some behaviour (function) inside it.

    syntex to create a class :-

        class class_name{
            variable_1 ;
            variable_2 ;
            constuctor(){   // constuctor   }
            function_name(){    // defination   }
        }

        NOTE : consturctor is also a 

    syntex to create a object :-

        let object_name = new class_name();


3. Inheritance in JS 
-> inheritance is passing down propeties & methodes from parent class to child class.

    syntex :-

    class parent{
        // class defintaion
    }
    class child extends perent{
        // child class defination 
    }

    NOTE : if the child and the parent have same method , chilsd will be used [Method Overriding]


4. super key word 
-> super key word is use to invoke the constructor of base class or use the funtion of base class

    1. at the time of the consturnctor call at child class 

    syntex :-

    class parent{
        constructor(){
            // defination 
        }
    }
    class child extends parent{
        constructor(atr){
            super(); // this is nessesary before using this key word in child constructor 
            this.atr = atr;
        }
    }

    2. at the time of the calling the function of the parent class from child class 

    class parent{
        constructor(){  // defination   }
        function1(){    // defination   }
    }
    class child extends parent{
        constructor(){  // defination   }
        funtion2(){
            // super keyword is use to access the funtion of the parent class
            super.function1();   
            //  defination 
        }
    }