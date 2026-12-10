let m = 4, n = 3;
let mat = [
   
[1, 2, 3],
[1, 5, 3]

];

function boundaryTraversal(m, n, arr) {
  let left=0;
  let right=arr[0].length-1;
  let top=0;
  let bottom=arr.length-1;
  let res=[];



    for(let i=left;i<=right;i++){
      res.push(arr[top][i]);
    }
    top++;

    for(let i=top;i<=bottom;i++){
      res.push(arr[i][right]);
    }
    right--;

    if(top<=bottom){
      for(let i=right;i>=left;i--){
        res.push(arr[bottom][i]);
      }
      bottom--;
    }

    if(left<=right){
      for(let i=bottom;i>=top;i--){
        res.push(arr[i][left]);
      }
      
    }
  

  return res.join('\n');
}

console.log(boundaryTraversal(m, n, mat));