function printTillN(N, i) {
 if(i>N){
  return 
 }
 console.log(i)
 printTillN(N,i+1)
}
console.log(printTillN(5,1))

//How to  this in horizonal order 