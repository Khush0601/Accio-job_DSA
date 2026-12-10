let arr = [
    [7, 2, 3],
    [2, 3, 4],
    [5, 6, 1]
];
function rotateImage(arr) {
 let res=[]
  for(let i=0; i<arr.length; i++){
  let rowArr = [];
  for(let j=arr.length-1; j>=0; j--){
    rowArr.push(arr[j][i]);
  }
  res.push(rowArr.join(' '));
}
console.log(res.join('\n'));
}
rotateImage(arr)