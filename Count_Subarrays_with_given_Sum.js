let k=-10;
let arr=[10 ,2 ,-2, -20 ,10];
function findLongestSubArray(arr, k) {
  let res=[]
    arr.sort((a,b)=>a-b)
    let left=0;
    let right=arr.length-1;

    while(left<=right){
    //   let mid=Math.floor((left+right)/2)
      if(arr[left]+arr[right]===target){
       res.push([arr[left],arr[right]])
      }
      left++

    }

 return res
}
console.log(findLongestSubArray(arr,k))