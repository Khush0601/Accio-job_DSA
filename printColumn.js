let mat=[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
let n=3
let m=3


function printMatrixColumnwise(mat, n, m) {
  let result=[]
  for(let i=0;i<n;i++){
    let col=[]
    for(let j=0;j<m;j++){
     let column=mat[j][i]
     col.push(column)
    }
    result.push(col.join(' '))
  }
  return result.join(' ')
  
}
console.log(printMatrixColumnwise(mat, n, m))