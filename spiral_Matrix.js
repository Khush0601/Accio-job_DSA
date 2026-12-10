//top-bottom=>left-right=>bottom-top=>right-left
let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

let left=0;
let top=0;
let right=arr[0].length-1;
let bottom=arr.length-1;
let res=[]
while(left<=right && top<=bottom){

  for(let i=top;i<=bottom;i++){
    res.push(arr[i][left])
  }
  left++


    for(let i=left;i<=right;i++){
      res.push(arr[bottom][i])
    }
    bottom--



    for(let i=bottom;i>=top;i--){
      res.push(arr[i][right])
    }
    right--;



    for(let i=right;i>=left;i--){
      res.push(arr[top][i])
    }
    top++

}
console.log(res)//[ 1, 4, 7, 8, 9,6,3,2,5]









