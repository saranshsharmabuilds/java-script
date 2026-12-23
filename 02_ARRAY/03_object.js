//SINGLETON 

//objects literaals object declare krne ka tarika

const mySym= Symbol("key1")
const JsUser ={
    name:"saransh",
    //mySym:"mykey1",   //iss form se toh string output ayega ;agar symbol m use krna hai to brac ayega
    [mySym]:"mykey1",

    "full name" :"saransh sharma", //there is no chance we can access this via a dot ..square brac m hi ayega 
    age:20,
    location:"jaipur",
    email:"sarjdh@gmail.com" ,
    isLoggedIn:false,
    lastLogIn:["mon","asat"]
}
//how to acces objects
//console.log(JsUser.email);
//console.log(JsUser["email"]); //" " meh isliye kyuki as a string inout dena pdega tab initialsie hoga

//console.log(JsUser["full name"]);

//console.log(typeof JsUser.mySym); //aise to string dega agr sym form m access karna ah to brac lgenege 

//console.log(JsUser[mySym]); //corect form 

JsUser.email= "datsndha@gmail.com"
//Object.freeze(JsUser)// freeze isliye ki ab ke badme koi email change krega to vo nahi hoga
//console.log(JsUser);


//***********how to o/p symboll**************/
// const mySym= Symbol("key1") define 
//   const Jsuser={
//      [mySym]:"mykey1"}
//    console.log(typeof JsUser[mySym]);


//******************* FUNCTIONS************************ */
JsUser.greeting=function(){
    console.log("hello js user");
}


JsUser.greetingTwo=function(){
    console.log(`hello js user,${this.name}`);  //backtick is string interpolation
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
