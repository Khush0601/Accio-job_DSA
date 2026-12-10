let votes = [
    ["12678345", "BJP"],
    ["57891082", "Congress"],
    ["12678345", "AAP"],
    ['34567','BJP'],
    ['234567','TMC'],
    ["65489", "TMC"],
    ['2345679','JDU']
];
function countVotes(arr) {
    let map=new Map()
    for(let i=0;i<arr.length;i++){
        if(!map.has(arr[i][0])){
            map.set(arr[i][0],arr[i][1])
        }
    }

    let partyMap=new Map()
    for(let [key,value] of map){
     if(!partyMap.has(value)){
        partyMap.set(value,1)
     }
     else{
        partyMap.set(value,partyMap.get(value)+1)
     }
    }

    let res=[]
    for(let [key,value] of partyMap){
        res.push([key,value])
    }
    
    res.sort((a,b)=>{
        if(a[0]>b[0]){
          return 1
        }
        else if(a[0]<b[0]){
          return -1
        }
        else{
          return 0
        }
    })
      
    for( let el of res){
        console.log(el[0],el[1])
    }



}
console.log(countVotes(votes))
//solved using Map
//output
//BJP 2
// Congress 1
// JDU 1
// TMC 2