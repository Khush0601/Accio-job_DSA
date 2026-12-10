// frequency/count of each el of array

// let arr=[1,2,3,4,5,1,2,3]

// let obj=new Map()
// for (let i=0;i<arr.length;i++){
//   let key=arr[i]
//     if(!obj.has(key)){
//         obj.set(key,1)
//     }
//     else{
//         let value=obj.get(key)+1
//         obj.set(key,value)
//     }
// }
// console.log(obj)


//array of object:frequency 
const arr = [
  { id: 1, name: "Khushboo" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Amit" },
  { id: 4, name: "Khushboo" },
  { id: 5, name: "Rahul" },
  { id: 6, name: "Priya" },
  { id: 7, name: "Amit" },
  { id: 8, name: "Khushboo" },
  { id: 9, name: "Priya" }
];


let obj=new Map();
for(let i=0;i<arr.length;i++){
  let key=arr[i].name;
  if(!obj.has(key)){
    obj.set(key,[arr[i]])
  }
  else{
    let value=[...obj.get(key),arr[i]]
    obj.set(key,value)
  }
}
console.log(obj)















