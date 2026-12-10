let n=3, m=5
let matrix = [
    [0, 1, 1, 1, 1],
    [0, 0, 0, 1, 1],
    [0, 0, 0, 1, 1]
];
let maxCount=0;
let index=-1;
for(let i=0;i<matrix.length;i++){
  
  let oneCount=0
  for(let j=0;j<matrix[i].length;j++){
    if(matrix[i][j]===1){
      oneCount+=1
    }
  }
// console.log(oneCount)
  if(oneCount>maxCount){
    maxCount=oneCount
    index=i
  }
}
console.log(index)
