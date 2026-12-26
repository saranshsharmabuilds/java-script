 
// {}///itsss knwn as scope

// if (true ){
// let a=10
// const b=20
// var c=30
// }
// console.log(a); //it wont give ans bcoz a is only available inn block
// console.log(b);//it wont give ans bcoz b is only available inn block
// console.log(c); //c block ko ignore krta hia and gives ans

//Scope means: variable ko code ke kis area mein access kar sakte ho.

//Global scope means: variable function ya { } block ke bahar bana ho, so usually poore file mein access ho sakta hai.
// Local / block scope means: variable { } ke andar bana ho, so sirf us block ke andar use hoga.



let a =300
if(true){
    let a=10
    console.log(a );
    
}
console.log(a); ///10,300

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

 