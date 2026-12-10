function result(n){
if(n==0){
  return
}
  // console.log(n)
  result(n-1)
  console.log(n)
}
result(10)

function resultt(m){
  if(m>10){
    return
  }
  
  resultt(m+1)
  console.log(m)
}
resultt(1)

// find max using recursion



function Maximum(n){
  if(n==0){
    return 0
  }
 let last=n%10; 

let r= Maximum(Math.floor(n/10))
 return Math.max(last,r)

}
console.log(Maximum(1623))




//find sum of digits using recursion
function result(n){
  if(n===0){
    return 0
  }

  return n+result(n-1)
  
}
console.log(result(5))


//find factorial of a number using recursion



function result(n){
  if(n===0){
    return 1
  }

  return n*result(n-1)
  
}
console.log(result(5))


//count of digits in a number using recursion
function countDigits(n){
  if(n==0){
    return 0
  }
  return 1+countDigits(Math.floor(n/10))

}
console.log(countDigits(1623))


//prime number using recursion
//forloop and while loop se jitne v question h number related ; sare recursion use krke solve krna 

