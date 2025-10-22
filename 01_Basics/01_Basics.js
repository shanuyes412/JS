const accountId = 144553
let accountEmail = "shanumalil@gmail.com"
var accountPassword = "shanumali@123"
accountCity = "Muzaffarnagar"

// accountId = 2 //not allowed

accountEmail = "malik@gmail.com"
accountPassword = "malik@123"
accountCity = "Delhi"
let accountState; // value of accountState is undefined it jsut reserves the memory space in case if i have to assign value later   

console.log(accountId);

/*

    1. const - block scope, cannot be re-assigned
    2. let - block scope, can be re-assigned
    3. var - function scope, can be re-assigned
    4. without var/let/const - global

    5. var is not used now beacuse of its scope issues like if i use var in for loop then it will be accessible outside the loop also which is not good practice so instead of var we use let now because let has block scope means it will be accessible only inside the block not outside the block. but we can use var when we have to support old browsers and also in some specific use cases like if we want to declare a variable which should be accessible globally then we can use var.

    also we should always use const by default and only use let when we know that the variable value will change in future.

    if we do not use var/let/const then the variable will be declared in global scope which is not a good practice because it can lead to variable name conflicts and also it can be modified from anywhere in the code which can lead to unexpected behavior.

*/

console.table([accountId,accountEmail, accountPassword, accountCity,accountState])

