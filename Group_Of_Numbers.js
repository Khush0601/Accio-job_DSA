let arr=[1, 2, 3,3,3,2,2, 3, 2, 1];

function sortByFrequency(arr) {

 let map=new Map();
  for(let i=0;i<arr.length;i++){
    let key=arr[i]
    if(!map.has(key)){
      map.set(key,1)
    }
    else{
      let value=map.get(key)+1;
      map.set(key,value)// map pe sara value set kr diya 
    }
  }

  
  let res=[]
  for(let [key,value] of map){ //map pe iteration kr rhe hai
    res.push([key,value])
  }
  // sort kr rhe h taking frequency k hisab se desc order m mile 
  res.sort((a,b)=>{
    if(a[1]>b[1]){
      return -1
    }
    else if(a[1]<b[1]){
      return 1
    }
    else{
     return b[0] - a[0]
    }
  })// ye bs descending order m sort kr de dega phir aage key print krani h 
  

return res.map((el)=>el[0]).join(' ')

}
console.log(sortByFrequency(arr));