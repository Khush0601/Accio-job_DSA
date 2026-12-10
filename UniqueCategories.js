let arr=[
    ["Exhibit 1", "Category 1"],
    ["Exhibit 2", "Category 2"],
    ["Exhibit 3", "Category 3"],
    ["Exhibit 4", "Category 3"]
]
 let arry=[]
for(let i=0;i<arr.length;i++){
   if(!arry.includes(arr[i][1])){
    arry.push(arr[i][1])
   }
 
  


}
console.log(arry.join(' '))