import { readFileSync } from "node:fs";

const bubbleSort = (arr: number[], ascending: boolean = true):number[] =>{
    
    const n = arr.length;
    let temp = 0;
    
    // Loop through the array
    for (let i = 0; i < n - 1; i++) {
        
        // Loop through the array again for comparison
        for (let j = 0; j < n - i - 1; j++) {
         
            // If ascending is true, sort in ascending order
            if (ascending) {
                if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
         
            // If ascending is false, sort in descending order
            }else{
                if (arr[j] < arr[j + 1]) {
                    temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                
            }
        }
    }
}
    return arr;
};
const fileText = readFileSync(
  new URL("./unsorted-decimal-array.json", import.meta.url),
  "utf8"
);
const numbers: number[] = JSON.parse(fileText);
const sorted = bubbleSort(numbers);
console.log(sorted);
export { bubbleSort };