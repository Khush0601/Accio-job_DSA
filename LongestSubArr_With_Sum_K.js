let k=15;
let arr=[10, 5, 2, 7, 1, 9];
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
      // res.push(tempArr)
      if (sum === k) {
      res.push(tempArr)
      }
     
    }
  }
  
  let maxLength=0;
  let subArr=[]
  for(let i=0;i<res.length;i++){
    if(res[i].length>maxLength){
      maxLength=res[i].length
    //   subArr.push(res[i])
    }
  }
  console.log(maxLength)
//   console.log(subArr)
}
findLongestSubArray(arr, k);