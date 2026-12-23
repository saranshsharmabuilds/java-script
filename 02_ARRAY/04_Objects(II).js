
const tinderUser={}
tinderUser.name="sarabsh"
tinderUser.id="123ffds"
tinderUser.isLoggedIn=false

//console.log(tinderUser);

const regularUser = {
    email:"saransh@gmail.com",
    fullname:{
        userfullname:{
            firstname:"saransh",
            lastnaem:"sharma"

        }
    }
}
//console.log(regularUser.fullname.userfullname.firstname);

//what if agr full name exist hi nhi krta then we write "fullname?"" ki agr full name hai then proced


const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}
const obj4={5:"a",6:"b"}

//const obj3= Object.assign({},obj1,obj2,obj4)  
// ye { } isliye dia taki ye sari values combinen hojaygi then resukt yehi ayega


//console.log(obj1);
//iska ans '1': 'a', '2': 'b', '3': 'a', '4': 'b' ayega agar
 //Object.assign(obj1,obj2)  aise written ho kyuki tb obj1 m remaining objects overwrite hojaynngr

 //but agr Object.assign({},obj1,obj2) aisa likha hai to vo object 1 ko chedega hi nhi ans '1': 'a', '2': 'b' ayega kyuki pehle hi {} m dono objects overwrite hogye hain

 const obj3={...obj1,...obj2}   //spread opr supremacy
//console.log(obj3)


 //database sse values aygei 
 const users =[
    {
        id:1,
        email:"hfukejn@gmail.com"
    }, 
     {
        id:1,
        email:"hfukejn@gmail.com"
    }  ,
    {
        id:1,
        email:"hfukejn@gmail.com"
    }
 ]
users[1].email
//console.log(tinderUser);
//console.log(Object.keys(tinderUser));  //[ 'name', 'id', 'isLoggedIn' ]
//izze kya hua objects bnane se ki ye tinderuser ka data type array ban gaya hain

//console.log(Object.values(tinderUser));
 //key ki values nikl skte hain =>[ 'sarabsh', '123ffds', false ]

// console.log(Object.entries(tinderUser));
//[ 'sarabsh', '123ffds', false ]
 
//console.log(tinderUser.hasOwnProperty('isLoggedIn')); //way of chechking ki iss naam ki prop hai yah nahip\
 
 const course={
    coursename:"js in  hindi",
    price:999,
    courseInstructor:"hitesh"
 }

 //course.courseInstructor 
 const {courseInstructor:instructor}= course
 //console.log(courseInstructor);
 console.log(instructor); //destructure of code
 
 //********************API's************************************* */

