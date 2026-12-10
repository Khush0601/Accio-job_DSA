
let str = "We promptly judged antique ivory buckles for the next prize";

function checkPangram(str) {
  let map = new Map();

  str = str.toLowerCase();

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (char >= 'a' && char <= 'z') {
     if(!map.has(char)){
        map.set(char, 1);
     }
      else{
        let value=map.get(char)+1
        map.set(char,value)
      }
    }
  }
console.log(map)
  if (map.size === 26) {
    console.log("pangram");
  } else {
    console.log("not pangram");
  }
}

checkPangram(str);
