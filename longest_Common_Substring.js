let string1="ABABC"
let string2="BABCA"


function longestCommonSubstring(string1, string2) {
  let result1=[]
  let result2=[]
  let res=[]
  let finalAns='No Common Substring'
  for(let i=0;i<string1.length;i++){
    for(let j=i;j<string1.length;j++){
      let tempArr=[]
      for(let k=i;k<=j;k++){
        tempArr.push(string1[k])
      }
      result1.push(tempArr.join(''))
    }
  }

  for(let i=0;i<string2.length;i++){
    for(let j=i;j<string2.length;j++){
      let tempArr=[]
      for(let k=i;k<=j;k++){
        tempArr.push(string2[k])
      }
      result2.push(tempArr.join(''))
    }
  }
  for(let i=0;i<result1.length;i++){
    for(let j=0;j<result2.length;j++){
      if(result1[i]===result2[j]){
        res.push(result1[i])
      }
    }
  }

  if(res.length===0){
    return finalAns
  }
  else{
  let longeststr=res[0]
  for(let i=0;i<res.length;i++){
    if(longeststr.length<res[i].length){
      longeststr=res[i]
      finalAns=longeststr
    }
  }
  }

  
  
  return finalAns
 
}
console.log(longestCommonSubstring(string1, string2))