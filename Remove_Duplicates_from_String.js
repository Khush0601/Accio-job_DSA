// removed Duplicates using set
let str='hello'

function removeDuplicates(str) {
    let set=new Set()
  for(let i=0;i<str.length;i++){
    set.add(str[i])
  }
  return [...set].join('')
}
console.log(removeDuplicates(str))