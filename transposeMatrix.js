let mat=[
  [1, 6, 1, 1],
  [2, 2, 2, 2],
  [3, 8, 3, 3],
  [4, 4, 4, 4]
]



function matrixTranspose(mat) {
  let result=[]
  for(let i=0;i<mat.length;i++){
    let rowArr=[]
    for(let j=0;j<mat[i].length;j++){
      colum=mat[j][i]
      rowArr.push(colum)
      
      
    }
    result.push(rowArr.join(' '))
  }
  
 return result.join('\n')
}
console.log(matrixTranspose(mat))