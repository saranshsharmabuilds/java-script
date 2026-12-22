//JavaScript Date objects represent a single moment in time in a platform-independent format. Date objects encapsulate an integral number that represents milliseconds since the midnight at the beginning of January 1, 1970, UTC (the epoch).

let myDate = new Date ()
// console.log(myDate); //2026-12-22T04:17:54.039Z

// console.log(myDate.toString()); //Tue Dec 22 2026 04:18:41 GMT+0000 (Coordinated Universal Time)

// console.log(myDate.toDateString()); =>Tue Dec 22 2026
// console.log(myDate.toLocaleString()); =>12/22/2026, 4:20:46 AM
//console.log( typeof myDate); //date is an object

let myCreatedDate = new Date ("2026-05-12")
//console.log(myCreatedDate.toDateString());

//*******TIME STAMPS ARE USED WHEN MAKING POLE OR WHO COMPLETETD THEE ASIGN FIRST******* */
let myTimestamp = Date.now()
//console.log(myTimestamp);  both these return timestamps in miliseconds
//console.log(myCreatedDate.getTime());
//console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth()+1); //+1 bcoz jan starts from index 0

console.log(newDate.getHours());


console.log(newDate.toLocaleString('default',{
    weekday : "long",

}));

