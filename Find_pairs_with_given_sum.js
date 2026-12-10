let n = 5, sum = 4;
let arr = [8, 2, 2, 2, 3];
function findSum(arr, n, sum) {
    let res=[]
    arr.sort((a,b)=>a-b)
  let left=0;
  let right=arr.length-1;
  while(left<right){
    if(arr[left]+arr[right]==sum){
       res.push([arr[left],arr[right]])
       left++;
       right--
    }
    else if(arr[left]+arr[right]>sum){
     right--
    }
    else{
        left++
    }
  }
  return res.length
}
console.log(findSum(arr,n,sum))