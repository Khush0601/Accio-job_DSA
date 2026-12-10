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
    for(let i=left;i<=right;i++){
    res.push(arr[top][i])
  }
  top++

if(top<=bottom){
  for(let i=right;i>=left;i--){
  res.push(arr[top][i])
}
top++
}

}

console.log(res)










