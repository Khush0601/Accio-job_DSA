let n=9;

for(let i=1;i<=n;i+=2){
    let str=""
    for(let s=1;s<=(n-i)/2;s++){
        str+=' '
    }
    for(let k=1;k<=i;k++){
        str+='*'
    }
    console.log(str)
}
for(let i=n-2;i>=1;i-=2){
    let str=''
    for(let s=1;s<=(n-i)/2;s++){
        str+=' '
    }
    for(let k=1;k<=i;k++){
        str+='*'
    }
    console.log(str)
}