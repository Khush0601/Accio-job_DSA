//reverse the number 
function reverseNumber(n){
 if(n==0){
    return ''
 }
 let last=n%10;
 
 return last+reverseNumber(Math.floor(n / 10));
 
 
}
console.log(reverseNumber(1234))

// print Arr El: starting se 

// let arr=[1,2,3,4]
// function printArray(arr,i){
//   if(i<0){
//     return
//   }
  
//   printArray(arr,i-1)
//   console.log(arr[i])
// }
// printArray(arr,arr.length-1)


//print reverse array el
// let arr=[1,2,3,4]
// function printArray(arr,i){
//   if(i==arr.length){
//     return
//   }
  
//   printArray(arr,i+1)
//   console.log(arr[i])
// }
// printArray(arr,0)

//sum of Array elements
// let arr=[1,2,3,4]
// function sum(arr,i){
//   if(i==arr.length){
//     return 0
//   }
  
//  return arr[i]+sum(arr,i+1);
  
// }
// console.log(sum(arr,0))


// max find kro array m : sara negative value dekr  check krnge 
let arr=[10,2,3,4]
function sum(arr,i){
  if(i==arr.length){
    return -Infinity
  }
  let max=arr[i]
 return Math.max(max,sum(arr,i+1))
  
}
console.log(sum(arr,0))

//min find krnge array el m se
// let arr = [10, -22, 3, 4];

// function sum(arr, i) {
//   if (i == arr.length) {
//     return Infinity;
//   }

//   let max = arr[i];

//   return Math.min(max, sum(arr, i + 1));
// }

// console.log(sum(arr, 0));

//target find krna h array m 
// let arr=[10,2,3,4]
// function xTarget(arr,i,target){
//   if(i==arr.length){
//     return false;
//   }
//   if(arr[i]===target){
//      return true
    
//   }
//   return  xTarget(arr,i+1,target)
  
// }
// console.log(xTarget(arr,0,5))


//Inplace use krke :reverse the array
// let arr=[10,2,3,4]
// function reverseInplace(arr,l,r){
 
// if(l>=r){
//   return arr;
// }
//   [arr[l],arr[r]]=[arr[r],arr[l]]
//   return reverseInplace(arr,l+1,r-1)
 
  
// }
// console.log(reverseInplace(arr,0,arr.length-1))

// isme iska dry run puchna h thik h 







// // fibonacci series
// function fib(n){
// if(n==0){
//   return 0
// }
// if(n==1){
//   return 1
// }
//   return fib(n-1)+fib(n-2)
  
// }
// function series(n){
//   if(n==0){// 0 yha include kr liya h isiliye
//     return ;
//   }
//   series(n-1)
//   console.log(fib(n-1))
// }
// series(5)
