function sayMyName(){
 console.log("s");
 console.log("a");
 console.log("r");
 console.log("a");
 console.log("n");
 console.log("s");
 console.log("h");
    
}
//sayMyName()

//function addTwoNumbers(number1,number2){ //its no1 ,no2 are parameters
  // console.log(number1+number2);
//}
addTwoNumbers(4,5) //9 these passing of values of 4,5 are arguments
//addTwoNumbers(4,"5") //45

//const result=addTwoNumbers(4,5)
//console.log("result is",result);
 //result is undefined bcoz  fn doesnt have return 
//console.log(number1+number2) ===>>> return number1 + number2;then it will say result is 9 
//console log shows something in console but return sends a vakue back from thr fn where it is called
 
function addTwoNumbers(number1,number2){
// let result = number1+number2 
  //return result
  return number1+number2
}

const result=addTwoNumbers(4,5)
//console.log("result is",result) ;  //result is 9


function loginUserMessage(username){
    if(username===undefined){
        console.log("please enter a username");
        return  //yha pe return ka ye fayda hoga ki ab age process hi nhi krega voh yha se hi return hojayega so jab            console.log(loginUserMessage()) ayegaa toh vog pls enter a ussrname ajayega 
    }
    return `${username} just logged in`
}
//console.log(loginUserMessage("saransh")) //saransh just logged in
//console.log(loginUserMessage("")) // just logged in
//console.log(loginUserMessage()) //undefined just logged in

//ab ye puri if wli chhez krne se acha pehel; hi define krdo for eg
// function loginUserMessage(username="sam") ab agr kuch bhi pass nhi kroge ot sam just logged in ajayega


//shopping cart wherw we dont know kitne no  ayenege
function calculateCartPrice(...num1) //ye 3 ... are rest opr agr ye nahi lgate toh only 200 milta ,ye lagate hi 3no no array ke form m agaya
{
    return num1
}
console.log(calculateCartPrice(200,300,400,800));


// function calculateCartPrice(val1,val2,...num1){
//     return num1
// }
// console.log(calculateCartPrice(200,400,500,2000));//ans would be 500,2000 becausse the 200,400 toook up by val1 and val 2



// When an object is passed to a function,
// the parameter becomes a temporary/local name for that object.
// user is the argument (object passed to the function).
// userData is the parameter (temporary name inside the function).
 //now obj ko fn m kaise pass kare 
// // userData refers to the same object as user during this function call. class m person ka asli naam saransh hai but teacher use student bol raha hai but person to same hi h
const user = {
    username:"saransh",
    price:200
}
function handleObject(anyobject){
console.log(`username is ${anyobject.username} 
    and price is  ${anyobject.price}`); 
}
handleObject(user) ////// Same as user.username,// Same as user.price //// Function parameters make functions reusable.
// The same function can accept a different object too:

handleObject({
    username:"sam",
    price:399
}) //wee can directly write this too=>username is sam and price is  399

const myNewArray = [200,400,100,600]
function returnSecondValue(getArray) {
    return getArray[2]
}
console.log(returnSecondValue(myNewArray));
//getArray ek parameter hai: function ke andar array ka temporary naam.

// or we can say we can directly put value in it 
console.log(returnSecondValue([200,400,100,600]));



