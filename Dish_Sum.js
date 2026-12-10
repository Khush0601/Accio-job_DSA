let arr=[
  ["1", "Dish1", 10],
  ["2", "Dish2", 20],
  ["3", "Dish3", 30]
] 

function totalPrice(arr) {
  let totalsum=0;
  for(let i=0;i<arr.length;i++){
    
      let price=arr[i][2]
      totalsum+=price
    
  }
  console.log(totalsum)
}
console.log(totalPrice(arr))