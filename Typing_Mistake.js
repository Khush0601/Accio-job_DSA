let layout1 = "qwertyuiopasdfghjklzxcvbnm";
let layout2 = "veamhjsgqocnrbfxdtwkylupzi";
let text = "FpcpEbb2019";
 
//contest question 

function convertKeyboardLayout(layout1, layout2, text) {
   let map=new Map()
  let res=''
   for(let i=0;i<layout1.length;i++){
     map.set(layout1[i],layout2[i])
     map.set(layout1[i].toUpperCase(),layout2[i].toUpperCase())
   }

  for(let i=0;i<text.length;i++){
    if(map.has(text[i])){
      res+=map.get(text[i])
    }
    else{
      res+=text[i]
    }
  }
  return res
}
console.log(convertKeyboardLayout(layout1, layout2, text));