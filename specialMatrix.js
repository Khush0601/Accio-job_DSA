
let matrix = [
    [1, 0, 1],
    [0, 2, 0],
    [2, 0, 3]
];

function special(matrix){
  
  for(let i=0;i<matrix.length;i++){
    for(let j=0;j<matrix[i].length;j++){
      const onDiagonal = (i === j) || (i + j === n - 1);
      if(onDiagonal && matrix[i][j] === 0){
       return false 
       }
       if(!onDiagonal && matrix[i][j]!=0){
        return false
       }
      
       
      }
    }
  return true

}
console.log(special(matrix))

