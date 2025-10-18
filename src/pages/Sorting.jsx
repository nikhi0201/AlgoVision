import React, { useState } from "react";
import VisualizationCanvas from "../components/VisualizationCanvas";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Sorting = () => {
  const [array, setArray] = useState([5, 2, 9, 1, 6, 3, 8]);
  const [stepDescription, setStepDescription] = useState("");
  const [inputValue, setInputValue] = useState(array.join(","));

  // Update array from input
  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleSetArray = () => {
    const parsed = inputValue
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((num) => !isNaN(num));
    setArray(parsed);
    setStepDescription("");
  };

  const handleReset = () => {
    setArray([5, 2, 9, 1, 6, 3, 8]);
    setInputValue("5,2,9,1,6,3,8");
    setStepDescription("");
  };

  // ---------------- Sorting Algorithms ----------------
  const bubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setStepDescription(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        await sleep(400);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          setStepDescription(`Swapped ${arr[j]} and ${arr[j + 1]}`);
          await sleep(400);
        }
      }
    }
    setStepDescription("Bubble Sort Completed!");
  };

  const insertionSort = async () => {
    const arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      setStepDescription(`Key selected: ${key}`);
      await sleep(400);
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        setArray([...arr]);
        setStepDescription(`Moving ${arr[j]} to index ${j + 1}`);
        j--;
        await sleep(400);
      }
      arr[j + 1] = key;
      setArray([...arr]);
      setStepDescription(`Inserted ${key} at index ${j + 1}`);
      await sleep(400);
    }
    setStepDescription("Insertion Sort Completed!");
  };

  const selectionSort = async () => {
    const arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      setStepDescription(`Selecting minimum from index ${i} to ${arr.length - 1}`);
      await sleep(400);
      for (let j = i + 1; j < arr.length; j++) {
        setStepDescription(`Comparing ${arr[j]} with ${arr[minIdx]}`);
        if (arr[j] < arr[minIdx]) minIdx = j;
        await sleep(300);
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
        setStepDescription(`Swapped ${arr[i]} and ${arr[minIdx]}`);
        await sleep(400);
      }
    }
    setStepDescription("Selection Sort Completed!");
  };

  const mergeSort = async () => {
    const arr = [...array];

    const merge = async (l, m, r) => {
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let i = 0,
        j = 0,
        k = l;

      while (i < left.length && j < right.length) {
        setStepDescription(`Comparing ${left[i]} and ${right[j]}`);
        await sleep(400);
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
        setArray([...arr]);
      }
      while (i < left.length) arr[k++] = left[i++];
      while (j < right.length) arr[k++] = right[j++];
      setArray([...arr]);
    };

    const sort = async (l, r) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      await sort(l, m);
      await sort(m + 1, r);
      await merge(l, m, r);
    };

    await sort(0, arr.length - 1);
    setStepDescription("Merge Sort Completed!");
  };

  const quickSort = async () => {
    const arr = [...array];

    const partition = async (low, high) => {
      const pivot = arr[high];
      setStepDescription(`Pivot chosen: ${pivot}`);
      let i = low - 1;
      for (let j = low; j < high; j++) {
        setStepDescription(`Comparing ${arr[j]} with pivot ${pivot}`);
        await sleep(300);
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          await sleep(300);
        }
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      setArray([...arr]);
      await sleep(300);
      return i + 1;
    };

    const sort = async (low, high) => {
      if (low < high) {
        const pi = await partition(low, high);
        await sort(low, pi - 1);
        await sort(pi + 1, high);
      }
    };

    await sort(0, arr.length - 1);
    setStepDescription("Quick Sort Completed!");
  };

  const heapSort = async () => {
    const arr = [...array];
    const n = arr.length;

    const heapify = async (n, i) => {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < n && arr[l] > arr[largest]) largest = l;
      if (r < n && arr[r] > arr[largest]) largest = r;

      if (largest !== i) {
        setStepDescription(`Swapping ${arr[i]} with ${arr[largest]}`);
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        setArray([...arr]);
        await sleep(400);
        await heapify(n, largest);
      }
    };

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);

    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      setArray([...arr]);
      setStepDescription(`Swapping root ${arr[i]} to index ${i}`);
      await sleep(400);
      await heapify(i, 0);
    }

    setStepDescription("Heap Sort Completed!");
  };

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Sorting Algorithms</h1>

      {/* Input Panel */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter array, e.g. 5,2,9,1"
          className="border p-2 rounded-lg w-64 text-center"
        />
        <button
          onClick={handleSetArray}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Set Array
        </button>
      </div>

      {/* Sorting Buttons */}
      <div className="flex gap-4 flex-wrap mb-6">
        <button onClick={bubbleSort} className="px-4 py-2 bg-purple-500 text-white rounded-lg">Bubble</button>
        <button onClick={insertionSort} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Insertion</button>
        <button onClick={selectionSort} className="px-4 py-2 bg-pink-500 text-white rounded-lg">Selection</button>
        <button onClick={mergeSort} className="px-4 py-2 bg-green-500 text-white rounded-lg">Merge</button>
        <button onClick={quickSort} className="px-4 py-2 bg-yellow-500 text-white rounded-lg">Quick</button>
        <button onClick={heapSort} className="px-4 py-2 bg-orange-500 text-white rounded-lg">Heap</button>
        <button onClick={handleReset} className="px-4 py-2 bg-gray-400 text-white rounded-lg">Reset</button>
      </div>

      {/* Visualization and Step Description */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl">
        <VisualizationCanvas array={array} />
        <div className="p-4 bg-gray-100 rounded-xl shadow-md md:w-64">
          <h3 className="font-semibold mb-2">Step by Step:</h3>
          <p className="text-gray-700">{stepDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default Sorting;
