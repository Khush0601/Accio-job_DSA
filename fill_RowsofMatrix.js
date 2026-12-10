let m = 5, n = 4;
let mat = [
    [1, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 1]
];

function BooleanMatrixProblem(m, n, mat) {
  
	for(let i=0;i<m;i++){
      let flag=false;
      for(let j=0;j<n;j++){
        if(mat[i][j]===1){
          flag=true
          break;
        }
      }
      if(flag){
    for(let j=0;j<n;j++){
      mat[i][j]=1
    }
  }
    }

  
	return mat.join('\n')
}
console.log(BooleanMatrixProblem(m, n, mat))