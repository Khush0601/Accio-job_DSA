
let arr=[1,5,3,2]

function selectionSort(arr) {
  // let count=0
  for(let i=0;i<arr.length-1;i++){
   let minInd=i
    for(let j=i+1;j<arr.length;j++){
      if(arr[minInd]>arr[j]){
        minInd=j
      }
    }
    [[arr[i]],[arr[minInd]]]=[[arr[minInd]],[arr[i]]]

}
  console.log(arr)
}
selectionSort(arr)