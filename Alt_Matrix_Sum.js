function alternateMatrixSum(mat, n) {
  
	let blackSum=0
  let whiteSum=0
  for(let i=0;i<mat.length;i++){
    for(let j=0;j<mat[i].length;j++){
      if((i==j)||(i+j)===mat.length-1){// diagonal ele and middle el find krne k liye 
       blackSum+=mat[i][j]
      }
      else{
        whiteSum+=mat[i][j]
      }
    }
  }
	console.log(blackSum)
  console.log(whiteSum)
}
