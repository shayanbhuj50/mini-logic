// let input =document.getElementById("input");
// let btn =document.getElementById("buttton");
// let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
// let email = email.value;
// function emailCheaker(){


// if(input.value.trim() === ""){
//     console.log("Enter your Email")
// }
// if (!regex.test(email)){
// console.log("Invalid Email")
// }
// if(regex.test(email)){
//     console.log("Email is Correct")
// }
// }
let input = document.getElementById("input");
let btn = document.getElementById("btn");

let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function emailChecker(){

    let email = input.value.trim();


    if(email === ""){
        console.log("Enter your Email");
        return;
    }


    if(!regex.test(email)){
        console.log("Invalid Email");
        return;
    }


    console.log("Email is Correct");

}


btn.addEventListener("click", emailChecker);