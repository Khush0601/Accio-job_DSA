//selection sort: sabse chhota element find karte hain aur usko sahi position par place karte hain. This process is repeated until the array is sorted.

let arr=[7,6,4,5,3]

for(let i=0;i<arr.length-1;i++){
  let min=i
  for(let j=i+1;j<arr.length;j++){
    if(arr[min]>arr[j]){
     min=j 
    }
    
  }
   let temp=arr[i]
     arr[i]=arr[min]
    arr[min]=temp
  // or yha destructre v kr sakte h 
  //[[arr[i]],[arr[min]]]=[[arr[min]],[arr[i]]]
}
console.log(arr)