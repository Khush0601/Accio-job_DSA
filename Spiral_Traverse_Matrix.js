let m = 4, n = 4;
let mat = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

function spirallyTraverse(arr) {
  let left=0;
  let right=arr[0].length-1;
  let top=0;
  let bottom=arr.length-1;
  let res=[];
  while(left<=right && top<=bottom){
    for(let i=left;i<=right;i++){
      res.push(arr[top][i])
    }
    top++
    for(let i=top;i<=bottom;i++){
      res.push(arr[i][right])
    }
    right--

   for(i=right;i>=left;i--){
     res.push(arr[bottom][i])
   }
  bottom--;
  //   if(top<=bottom){ isiliye krte h qki jb multiple cases hote h tb nhi toh ek case k liye shi h thik h 
   for(let i=bottom;i>=top;i--){
     res.push(arr[i][left])
   }
  left++   
  }
  return res
}
console.log(spirallyTraverse(mat))
	

	
