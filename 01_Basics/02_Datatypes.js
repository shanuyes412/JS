"use strict";// treat all js code as modern js code

// alert("Welcome to JS") // we use alert to show popup message to user but in nodejs alert is not defined its a browser specific feature

    /*
    
    so if we are writing a program in js or any other languages make sure your code is easy to read and understand by others also.

    in js semiclolons why we use it ? and why we not use it ?

    so semicolons are used to terminate a statement in js but in js its optional to use semicolons because js engine automatically adds semicolons at the end of each statement during the compilation phase this process is called automatic semicolon insertion (ASI) but its a good practice to use semicolons because it makes the code more readable and also it helps to avoid some unexpected errors which can occur due to ASI for example when we return an object from a function if we do not use semicolon then js engine will insert semicolon after return statement which will lead to unexpected behavior.

    */


// Data types in JS

// 1. Primitive data types: (stored in stack memory)
//     a. number => includes both integer and floating point numbers 2 to power 53 -1 to 2 power 53 -1
//     b. string => sequence of characters basically used to represent text
//     c. boolean => true or false
//     d. undefined => a variable which is declared but not assigned any value its value is undefined

//     e. null => represents no value or empty value type of null is object (this is a bug in js but we cannot change it now because it will break the existing code why it breakes because of backward compatibility what is written in the past should work in future also in simple words we cannot change the existing behavior of the language because libraries and frameworks anre written based on that behavior)

//     f. symbol => used to create unique identifiers for objects like const sym1 = Symbol('id'); const sym2 = Symbol('id'); sym1 and sym2 are different even though they have same description

//     g. bigint => used to represent integers larger than 2 to power 53 -1 we can create bigint by appending n at the end of the number like 9007199254741991n


// 2. Non-primitive data types: (stored in heap memory)
//     a. object=>basically a collection of key value pairs
//     b. array=>a special type of object used to store multiple values in a single variable
//     c. function=>a block of code which can be reused multiple times
