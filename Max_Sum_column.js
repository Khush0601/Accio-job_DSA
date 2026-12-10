function maxColSum(mat) {
  let SumArr=[]
 for(let i=0;i<mat[0].length;i++){
  let columnSum=0
  for(let j=0;j<mat.length;j++){
    columnSum+=mat[j][i]
  }
  SumArr.push(columnSum)
 }
//  return SumArr
 return Math.max(...SumArr)
}
console.log(maxColSum([
  [1, 4,5,6],
  [9, 6,7,8],
  [9, 1,2,3],
  [1, 2,3,4]
]))


// jab matrix equal nhi hoga like 3*2 ka hoga toh column aise find krnge 