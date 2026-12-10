// let n=5
// for(let i=1;i<=n;i++){
//   let str=''
//   for(let j=i;j>=1;j--){
//     str+=j
//   }
//   console.log(str)
// }

//Armstrong Nmber blw any range
let m=0
let n=160
let arr=[]
for(let i=m;i<=n;i++){
let str=String(i)
let length=str.length;
  let sum=0
  
for(let j=0;j<length;j++){
  let num=Number(str[j])**length;
  sum+=num
}
  
 if(Number(str)===sum){
   arr.push(sum)
 }
}
console.log(arr.join(' '))