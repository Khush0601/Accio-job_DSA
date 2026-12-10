let arr = [
    ["Student 1", "A"],
    ["Student 4", "B"],
    ["Student 3", "C"],
    ["Student 2", "D"]
];

arr.sort((a, b) => {
  if(a[0] > b[0]){
    return 1;
  }
  else if(b[0] > a[0]){
    return -1;
  }
  else{
    return 0;
  }
});

let res = arr.map((el) => {
  return el[0].replace(" ", "");
});

console.log(res);