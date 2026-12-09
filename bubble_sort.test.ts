import { describe, it, expect } from "vitest";
import { bubbleSort } from "./bubble_sort";

describe("Bubble Sort", () => {

    it("sorts an unsorted array", () => {
        expect(bubbleSort([7, 14, 11, 8, 9], true)).toEqual([7, 8, 9, 11, 14]);
    });

    it("handles an already sorted array", () => {
        expect(bubbleSort([1, 2, 3, 4, 5], true)).toEqual([1, 2, 3, 4, 5]);
    });

    it("sorts an array in descending order", () => {
        expect(bubbleSort([3, 1, 5, 2, 4], false)).toEqual([5, 4, 3, 2, 1]);
    });

    it("handles duplicate values", () => {
        expect(bubbleSort([4, 2, 4, 1, 2], true)).toEqual([1, 2, 2, 4, 4]);
    });

    it("handles negative numbers", () => {
        expect(bubbleSort([5, -3, 0, -8, 2], true)).toEqual([-8, -3, 0, 2, 5]);
    });

    it("handles an array with one element", () => {
        expect(bubbleSort([7], true)).toEqual([7]);
    });

    it("handles an empty array", () => {
        expect(bubbleSort([], true)).toEqual([]);
    });
    it("keeps the original array unchanged", () => {
        const originalArray = [3, 1, 4, 1, 5];
        const sortedArray = bubbleSort(originalArray, true);
        expect(originalArray).toEqual([3, 1, 4, 1, 5]);
        expect(sortedArray).toEqual([1, 1, 3, 4, 5]);
    })
});