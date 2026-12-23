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
console.log("result is",result) ;  //result is 9


function loginUserMessage(username){
    if(username===undefined){
        console.log("please enter a username");
        return  //yha pe return ka ye fayda hoga ki ab age process hi nhi krega voh yha se hi return hojayega so jab            console.log(loginUserMessage()) ayegaa toh vog pls enter a ussrname ajayega 
    }
    return `${username} just logged in`
}
console.log(loginUserMessage("saransh")) //saransh just logged in
console.log(loginUserMessage("")) // just logged in
console.log(loginUserMessage()) //undefined just logged in

//ab ye puri if wli chhez krne se acha pehel; hi define krdo for eg
// function loginUserMessage(username="sam") ab agr kuch bhi pass nhi kroge ot sam just logged in ajayega