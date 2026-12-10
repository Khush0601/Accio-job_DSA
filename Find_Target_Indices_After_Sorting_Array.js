let arr=[1, 2, 5, 4, 3,9,2];
let target=5
function maximum_occurrence(arr, n) {
   for(let i=0;i<arr.length-1;i++){
     let minInd=i
     for(let j=i+1;j<arr.length;j++){
       if(arr[minInd]>arr[j]){
         minInd=j
       }
     }
     [[arr[minInd]],[arr[i]]]=[[arr[i]],[arr[minInd]]]
   }
console.log(arr.indexOf(target))
}
maximum_occurrence(arr, target)