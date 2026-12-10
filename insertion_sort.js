//insertion sort algorithm
let arr=[5,4,3,2,1]// unsorted array

for(let i=1;i<arr.length;i++){
    let min=arr[i]// current el ko store krne k liye nhi toh current value kho jyegi,
    let j=i-1;
    while(j>=0 && arr[j]>min){
        arr[j+1]=arr[j]// higher no ko right side m krne k liye bs
        j--// loop se bhr aane k liye taki 0 index  pe pouch jaye
    }
    arr[j+1]=min
}
console.log(arr)

//sorted array 
let sortedArr=[1,2,3,4,5]