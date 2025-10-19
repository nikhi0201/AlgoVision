import React, { useState } from "react";
import VisualizationCanvas from "../components/VisualizationCanvas";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Sorting = () => {
  const [array, setArray] = useState([5, 2, 9, 1, 6, 3, 8]);
  const [colors, setColors] = useState(Array(7).fill("#60a5fa")); // Default blue
  const [stepDescription, setStepDescription] = useState("");
  const [inputValue, setInputValue] = useState(array.join(","));
  const [speed, setSpeed] = useState(400); // Animation delay (ms)

  const delay = () => Math.max(50, 800 - speed);

  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleSetArray = () => {
    const parsed = inputValue
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((num) => !isNaN(num));
    setArray(parsed);
    setColors(Array(parsed.length).fill("#60a5fa"));
    setStepDescription("");
  };

  const handleReset = () => {
    setArray([5, 2, 9, 1, 6, 3, 8]);
    setColors(Array(7).fill("#60a5fa"));
    setInputValue("5,2,9,1,6,3,8");
    setStepDescription("");
  };

  // Helper to highlight bars
  const highlight = async (indices, color) => {
    const newColors = [...colors];
    indices.forEach((i) => {
      if (i >= 0 && i < newColors.length) newColors[i] = color;
    });
    setColors(newColors);
    await sleep(delay());
  };

  const resetColors = () => setColors(Array(array.length).fill("#60a5fa"));

  // ---------------- Sorting Algorithms ----------------
  const bubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setStepDescription(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        await highlight([j, j + 1], "#facc15"); // yellow
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          setStepDescription(`Swapped ${arr[j]} and ${arr[j + 1]}`);
          await highlight([j, j + 1], "#ef4444"); // red
        }
        resetColors();
      }
    }
    setStepDescription("Bubble Sort Completed!");
    setColors(Array(arr.length).fill("#22c55e")); // green
  };

  const insertionSort = async () => {
    const arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      setStepDescription(`Key selected: ${key}`);
      await highlight([i], "#facc15");
      while (j >= 0 && arr[j] > key) {
        await highlight([j, j + 1], "#ef4444");
        arr[j + 1] = arr[j];
        setArray([...arr]);
        j--;
        await sleep(delay());
      }
      arr[j + 1] = key;
      setArray([...arr]);
      resetColors();
    }
    setStepDescription("Insertion Sort Completed!");
    setColors(Array(arr.length).fill("#22c55e"));
  };

  const selectionSort = async () => {
    const arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      await highlight([i], "#facc15");
      for (let j = i + 1; j < arr.length; j++) {
        await highlight([j, minIdx], "#facc15");
        if (arr[j] < arr[minIdx]) minIdx = j;
        await sleep(delay() / 2);
        resetColors();
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
        await highlight([i, minIdx], "#ef4444");
      }
      resetColors();
    }
    setStepDescription("Selection Sort Completed!");
    setColors(Array(arr.length).fill("#22c55e"));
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
        await highlight([k], "#facc15");
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
        setArray([...arr]);
        await sleep(delay());
      }
      while (i < left.length) arr[k++] = left[i++];
      while (j < right.length) arr[k++] = right[j++];
      setArray([...arr]);
      resetColors();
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
    setColors(Array(arr.length).fill("#22c55e"));
  };

  const quickSort = async () => {
    const arr = [...array];

    const partition = async (low, high) => {
      const pivot = arr[high];
      setStepDescription(`Pivot chosen: ${pivot}`);
      await highlight([high], "#f97316"); // orange pivot
      let i = low - 1;
      for (let j = low; j < high; j++) {
        await highlight([j], "#facc15");
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          await highlight([i, j], "#ef4444");
        }
        resetColors();
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      setArray([...arr]);
      await highlight([i + 1], "#22c55e");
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
    setColors(Array(arr.length).fill("#22c55e"));
  };

  const heapSort = async () => {
    const arr = [...array];
    const n = arr.length;

    const heapify = async (n, i) => {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      await highlight([i], "#facc15");

      if (l < n && arr[l] > arr[largest]) largest = l;
      if (r < n && arr[r] > arr[largest]) largest = r;

      if (largest !== i) {
        await highlight([i, largest], "#ef4444");
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        setArray([...arr]);
        await sleep(delay());
        await heapify(n, largest);
      }
      resetColors();
    };

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      setArray([...arr]);
      await highlight([0, i], "#ef4444");
      await sleep(delay());
      await heapify(i, 0);
    }

    setStepDescription("Heap Sort Completed!");
    setColors(Array(arr.length).fill("#22c55e"));
  };

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Sorting Algorithms</h1>

      {/* Input and Speed Controls */}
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
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg"
        >
          Reset
        </button>
      </div>

      {/* Speed Control */}
      <div className="flex flex-col items-center mb-6">
        <label className="font-semibold text-gray-700 mb-1">Animation Speed</label>
        <input
          type="range"
          min="100"
          max="750"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-64 accent-blue-500"
        />
        <p className="text-sm text-gray-600 mt-1">Speed: {speed} ms</p>
      </div>

      {/* Sorting Buttons */}
      <div className="flex gap-4 flex-wrap mb-6 justify-center">
        <button onClick={bubbleSort} className="px-4 py-2 bg-purple-500 text-white rounded-lg">Bubble</button>
        <button onClick={insertionSort} className="px-4 py-2 bg-indigo-500 text-white rounded-lg">Insertion</button>
        <button onClick={selectionSort} className="px-4 py-2 bg-pink-500 text-white rounded-lg">Selection</button>
        <button onClick={mergeSort} className="px-4 py-2 bg-green-500 text-white rounded-lg">Merge</button>
        <button onClick={quickSort} className="px-4 py-2 bg-yellow-500 text-white rounded-lg">Quick</button>
        <button onClick={heapSort} className="px-4 py-2 bg-orange-500 text-white rounded-lg">Heap</button>
      </div>

      {/* Visualization and Step Description */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl">
        <VisualizationCanvas array={array} colors={colors} />
        <div className="p-4 bg-gray-100 rounded-xl shadow-md md:w-64">
          <h3 className="font-semibold mb-2">Step by Step:</h3>
          <p className="text-gray-700">{stepDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default Sorting;
