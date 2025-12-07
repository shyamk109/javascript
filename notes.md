what is javascript?
    --JavaScript is a high-level,versatile and dynamic programming language primarily.
    --it is used for creating interactive and dynamic content on website.
    --it enables web developers to add functionality,interactivity and behaviour to web pages.

    characteristics of javascript:-
    1.High-level language.
    2.interpreted language.
    3.single threaded.
    4.locally typed.
    5.dynamic language.
    6.synchronous language.

1.how to declare variable
    for declaring variable,we have three keywords
        1.let
            --redeclaration is not possible.
            --reinitialization is possible.
        2.var
            --redeclaration is possible.
             --reinitialization is possible.
        3.const
            -- it is used to take constant value.
            -- declaration and initialization,we have to do in same line.
            --redeclaration is not possible.
            --reinitialization is not possible.

2.DATATYPE
    in javascript,we have two types of datatypes
        1.primitive.
        2.non-primitive.

            PRIMITIVE DATATYPE
                 1.number.
                 2.boolean.
                 3.string.
                 4.undefined
                       -- any variable that is declared but not initialized.
                 5.null.
                 6.bigint.
            
            NON-PRIMITIVE DATATYPE
                1.array.
                2.object.
                3.function.
TYPEOF
    --typeof operator is used to know datatype of the variable.

diff bet undefined and null?
    undefined means variable is declared but not initialized.
    null means variable is initialized with null.

    typeof undefined is undefined
    typeof null is object.

how to identify datatype?
--using operator called typeof.

how browser understand it is javascript?
--every browser having javascript engine.

internal workflow of javascript?

PARSER
    --it checks for syntax and semantics.it  breaking the code into tokens in order to understand their meanings and these tokens gets converted into abstract syntax tree(AST).

Abstract Syntax Tree
    --It is  a hierarchical tree line structure of program representation which allows interpreter to understand the program.
    This AST is initially goes to the interpreter.

Interpreter
    --it lets the AST to get connverted into Byte Code.

Profiler
    --it will check for the repeating code that can be optimized .As soon as ,it gets the repeating code,it basically moves the code into compiler.

Compiler
    --it produced the most optimized  byte code.

Browser Engine
    --chrome=>v8 engine
    --edge=>chakra
    --firefox=>spider monkey

FUNCTION
    Function is set of code used for doing some specific task.
    it is ussed for code reusability.
    whenever we are creating function ,if we want to execute the function, we have to call function.

    types:-
        1.named function.
            the function that having some name is called named function.
        syntax:-
            function function_name(){
                code--
            }
        2.anonymous function
            the function that does not have any name.
        syntax:-
            function()
            {
                
            }
lexical scopping??
    In nested function,inner function can take all properties of outer function.but,outer function cannot access the properties of inner function.

callback,closure,higher order function.
Node JS it is run time enviroinment 
Higher order function 
The function that take another function as a parametere is a higher order function
 Call back function
 the function which is sent to the higher order function is call back function

 IIMF
 closure


---<ARRAY>
methods
    1.push()
        this method is used to add any element at end of the array.
        it will return the length of the modified array.
    2.pop()
        it is used to remove last element from the array.
        it will return the removed element.
    3.unshift()
        this method is used to add any element at the start of the array.
        it will return the length of the modified array.
    4.shift()  
        it is used to remove last element from the array.
        it will return the removed element.
    5.indexOf()
        it is used to know the index of the given element in the array.
        if the element is not present, it will return -1.
    6.concat()
        combines two or more values and return new array.
    7.includes()
        it will return true if the element is present in the array else it will return false.
    8.join()
        it is used to convert any array into string.

JSON
    --json is light-weighted data-interchange format that is easy for humans to read and write , and easy for machines to parse and generate.

        advantages of json:

           1.human-readable
            --json's structure is  easy fro developers to understand and write.
           2.lightweight
            --json is a minimal format that reduces the size of the data being transmitted.
           3.language independent.
            --json can be used  with many programming languages, including javascript,python,ruby,java etc..
        
        
    1.JSON.stringify()
     --it is  used to  convert any javascript object into json.
     --typeof json is string.
    2.JSON.parse()
     --it is used to convert any json data into javascript object

difference between == and ===(strictly equals)?

== it checks value only.
=== it checks value and type.

example:
console.log(20=="20");//true
console.log(20 === "20");//false

console.log(10 != "10");//false
console.log(10 !== "10");//true

for in loop
--for in loop is used to traverse and it will take the index.
for of loop
--for of loop is used to traverse and it will take the element.
--it is not possible with object,we cant traverse.
    
    for in---->array -->index
    for in---->object -->key

    for of---->array -->element
    for of---->object -->not possible.



    
    
    
    
    
    
    













