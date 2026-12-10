let n=7;
for(let i=n;i>=1;i-=2){
    let str=''
    for(let s=1;s<=(n-i)/2;s++){
        str+=' '
    }
    for(let k=1;k<=i;k++){
        str+="*"
    }
    console.log(str)
}