let str='stole now noch'

function Alphabets(str) {
let map=new Map()
let alphabetMap=new Map()
for(let i=0;i<str.length;i++){
  if(!map.has(str[i])){
    map.set(str[i],1)
  }
  else{
    let value=map.get(str[i])+1
    map.set(str[i],value)
  }
}
 for (let i = 97; i <= 122; i++) {
    let alphabet=String.fromCharCode(i);
   alphabetMap.set(alphabet,map.get(alphabet)||0);
}
  let res=[]
for(let [key,value] of alphabetMap){
  res.push(value)
}
return res.join(' ')
}
console.log(Alphabets(str))