let arr=[   
   [1, 2],
   [3, 4]
]

let x=2

function minOperations(matrix, x) {
   let arr = matrix.flat().sort((a,b)=>a-b)
   //divisibility check
   for(let i=1;i<arr.length;i++){
    if(arr[i]%x!=arr[0]%x){
        return -1
    }
   }

   // find median
   let mid=Math.floor(arr.length/2)
   
   let target=arr[mid]
   let count=0
   for(let i=0;i<arr.length;i++){
    let operation=(Math.abs(arr[i]-target)/x);
    count+=operation
   }

   return count
}
console.log(minOperations(arr,x))