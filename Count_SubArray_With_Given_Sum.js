let k=-10;
let arr=[10 ,2 ,-2, -20 ,10];
function findLongestSubArray(arr, k) {
  let res=[]
  for(let i=0;i<arr.length;i++){
    for(let j=i;j<arr.length;j++){
      let tempArr=[]
      let sum=0
      for(let k=i;k<=j;k++){
        tempArr.push(arr[k])
        sum+=arr[k]
      }
      if(sum===k){
        res.push(tempArr)
      }
    }
  }
  return res.length
}

console.log(findLongestSubArray(arr, k))
  