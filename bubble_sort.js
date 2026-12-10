// sort: ascending order and descending order
// To sort an array in ascending order, you can use the `sort()` method in JavaScript. Here's an example:
//bubble sort: adjacent elements are compared and swapped if they are in the wrong order. This process is repeated until the array is sorted.
//adjacent el ko compare karke swap karte hai agar wo galat order me hai. Ye process tab tak repeat hota hai jab tak array sorted nahi ho jata.
//bubble sort:just swapping the adjacent elements if they are in the wrong order. This process is repeated until the array is sorted.

// koi  nya variable nhi bnate isme ;iski space complexity:0(1)
//example of bubble sort in ascending order:
let arr=[2,1,3,9,1]

let count=0
for(let i=0;i<arr.length-1;i++){
    for(let j=0;j<arr.length-i-1;j++){//greater element last tak pouch chuka h isiliye hum i ko minus kar rahe hai
        count++
        if(arr[j]>arr[j+1]){
            let temp=arr[j]
            arr[j]=arr[j+1]
            arr[j+1]=temp
            
        }
    }
}
console.log(arr)

//selection sort:sabse smallest el ko find krnge then usko first position se swap krnge.



