function findMin(arr, i, n){
   if(i>=n){
    return Infinity
   }
   return Math.min(arr[i],i+1,n)


 }
 console.log(findMin([1,2,3],0,3))