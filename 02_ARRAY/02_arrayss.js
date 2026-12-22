const marvel_heroes =["thor","ironman","spiderman"]
const dc=["superman","flash","batman"]

//marvel_heroes.push(dc)
//console.log(marvel_heroes) //[ 'thor', 'ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
//console.log(marvel_heroes[3][1])   //flash


//const allHeroes=  marvel_heroes.concat(dc)

//console.log(allHeroes); //[ 'thor', 'ironman', 'spiderman', 'superman', 'flash', 'batman'  ]

//**************SPREAD OPERATOR***********************
const all_new_heroes = [...marvel_heroes,...dc] //concat and speard opr give same result ......spread opr se boht sari values add kar skte hain
console.log(all_new_heroes);




const another_array =[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array =  another_array.flat(Infinity)
console.log(real_another_array);


console.log(Array.isArray("saransh"))
console.log(Array.from("saransh"))
console.log(Array.from({name:"saransh"})) //this gives [] coz array cant convert this name into an array

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3)); //[100,200,300]

