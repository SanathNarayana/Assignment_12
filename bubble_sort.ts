import { readFileSync } from "node:fs";

const bubbleSort = (arr: number[], ascending: boolean = true):number[] =>{
    const copy = [...arr];
    const n = arr.length;
    let temp = 0;
    
    // Loop through the array
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        
        // Loop through the array again for comparison
        for (let j = 0; j < n - i - 1; j++) {
         
            // If ascending is true, sort in ascending order
            if (ascending) {
                if (copy[j] > copy[j + 1]) {
                temp = copy[j];
                copy[j] = copy[j + 1];
                copy[j + 1] = temp;
                swapped = true;
            }
         
            // If ascending is false, sort in descending order
            }else{
                if (copy[j] < copy[j + 1]) {
                    temp = copy[j];
                    copy[j] = copy[j + 1];
                    copy[j + 1] = temp;
                    swapped = true;
                
            }
    
        }
    }

    // If no two elements were swapped by inner loop, then break
    if (!swapped) {
            break;
        }
}
    return copy;
};

// Read the unsorted decimal array from the JSON file
const fileText = readFileSync(
  new URL("./unsorted-decimal-array.json", import.meta.url),
  "utf8"
);

// Parse the JSON file and sort the array
const numbers: number[] = JSON.parse(fileText);
const sorted = bubbleSort(numbers);
console.log(sorted);
export { bubbleSort };