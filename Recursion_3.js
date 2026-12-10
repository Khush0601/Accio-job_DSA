// Tree-Like recursion and BackTracking Recursion
// function abc(n){
//   if(n===0){
//     return 
//   }
//   console.log(n)
//   abc(n-1)
//   abc(n-1)

  
// }
// abc(3)


// print SubArray using Recursion

function subArray(arr,i,j){
  if(i===arr.length){
    return
  }
  if(j==arr.length){
   i=i+1
   j=i
  }
  console.log(arr.slice(i,j+1))
  subArray(arr,i,j+1)
}
subArray('abc',0,0)

// print SubString using Recursion

function subString(str,i,j){
  if(i===str.length){
    return
  }
  if(j==str.length){
   i=i+1
   j=i
  }
  console.log(str.slice(i,j+1))
  subArray(str,i,j+1)
}
subArray('abc',0,0)







