
// bubble Sort :Mein kitne swap hue h and first and last element kya h


let a=[6,4,1]
function bubbleSort(arr, n) {
  let res=[]
  let count=0
  for(let i=0;i<arr.length;i++){
    for(let j=0;j<arr.length-i-1;j++){
      if(arr[j]>arr[j+1]){
        [[arr[j]],[arr[j+1]]]=[[arr[j+1]],[arr[j]]]
        count++
      }
    }
  }
  res.push(count)
  res.push(arr[0])
  res.push(arr[arr.length-1])
  console.log(res.join('\n'))
}
bubbleSort(a,3)