// let arr1=[1 ,2 ,4 ,5 ,7]
// let arr2=[5 ,6 ,3 ,4 ,8]
// let x=9

// function findPairs(arr1, arr2, x) {
//   let res=[]
//   for(let i=0;i<arr1.length;i++){
    
//     let sumArr=[]
//     for(let j=0;j<arr2.length;j++){
//       if(arr1[i]+arr2[j]===x){
//         sumArr.push(arr1[i],arr2[j])
//       }
//     }
//     if(sumArr.length>0){
//       res.push(sumArr)
//     }
//   }

  
// return res.length===0?-1:res
// }
// console.log(findPairs(arr1, arr2, x))

// solve this question using Map
let arr1=[1 ,2 ,4 ,5 ,7]
let arr2=[5 ,6 ,3 ,4 ,8]
let x=9

function findPairs(arr1, arr2, x) {
  let res=[]
  let map=new Map()

  for(let i=0;i<arr2.length;i++){
    map.set(arr2[i],true)
  }

  for(let i=0;i<arr1.length;i++){
     let valueRequired=x-arr1[i]
     if(map.has(valueRequired)){
      res.push([arr1[i],valueRequired])
     }
  }




  
return res.flat().join(',')
}
console.log(findPairs(arr1, arr2, x))
