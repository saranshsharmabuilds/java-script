//***********ARRAYS******************
// storing a collection of multiple items under a single variable name, and has members for performing common array operations.
//elements can be diff toooo

//JavaScript arrays are resizable and can contain a mix of different data types 

//  js creates shsllow copies ;Object ki shallow copy ek aisi copy hoti hai jiski properties source object ke saath same references share karti hain (matlab unhi underlying values ko point karti hain). Is wajah se agar aap source ya copy mein se kisi ek ko badalte hain, toh doosra object bhi badal sakta hai. Yeh behavior deep copy se bilkul ulta hai, jisme source aur copy poori tarah independent hote hain.


//Object ki deep copy ek aisi copy hoti hai jisme source object aur uske saare nested objects/arrays ke liye bilkul naye references (copies) bante hain. Is wajah se source aur copy poori tarah independent hote hain—agar aap kisi ek mein top-level ya nested value badalte hain, toh doosre par koi asar nahi padta.


const myArr = [0,1,2,3,4,5]

//console.log(myArr["4"]); ans is 7m

//ARRAYS METHODS 
//myArr.push(6) adds this value to arr

//myArr.pop() //removes last digit

//myArr.unshift(9) //adds value in starting
//myArr.shift() //removes first digit

//console.log(myArr.includes(9));
//console.log(myArr.indexOf(3));
//console.log(myArr);


//const newArr = myArr.join()  //binds the array ans convert it into an string

//console.log(myArr);
//console.log(typeof newArr);

//************SLICE SPLICE****************** */

console.log("A",myArr); //A [ 0, 1, 2, 3, 4, 5 ]
const myn1= myArr.slice(1,3) //[ 1, 2 ]
console.log(myn1);  //1 SE START KRO AND 3 TK  JAO DONT INCLUDE 3 =>1,2
console.log("B ",myArr); //B  [ 0, 1, 2, 3, 4, 5 ]

const myn2 = myArr.splice(1,3) //

console.log("C",myArr) //C [ 0, 4, 5 ]
console.log(myn2); //[ 1, 2, 3 ]
