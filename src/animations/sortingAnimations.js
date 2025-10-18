// Helper delay
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// ---------------- Bubble Sort ----------------
export const bubbleSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      setHighlighted([j, j + 1]);
      await sleep(speed);
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        setArray([...arr]);
        await sleep(speed);
      }
    }
    if (!swapped) break;
  }
  setHighlighted([]);
};

// ---------------- Selection Sort ----------------
export const selectionSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      setHighlighted([minIdx, j]);
      await sleep(speed);
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      setArray([...arr]);
      await sleep(speed);
    }
  }
  setHighlighted([]);
};

// ---------------- Insertion Sort ----------------
export const insertionSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      setHighlighted([j, j + 1]);
      await sleep(speed);
      arr[j + 1] = arr[j];
      setArray([...arr]);
      j--;
      await sleep(speed);
    }
    arr[j + 1] = key;
    setArray([...arr]);
  }
  setHighlighted([]);
};

// ---------------- Merge Sort ----------------
export const mergeSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];

  const merge = async (l, m, r) => {
    let n1 = m - l + 1;
    let n2 = r - m;
    let L = arr.slice(l, m + 1);
    let R = arr.slice(m + 1, r + 1);

    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
      setHighlighted([k]);
      await sleep(speed);
      if (L[i] <= R[j]) arr[k++] = L[i++];
      else arr[k++] = R[j++];
      setArray([...arr]);
    }
    while (i < n1) { arr[k++] = L[i++]; setArray([...arr]); await sleep(speed); }
    while (j < n2) { arr[k++] = R[j++]; setArray([...arr]); await sleep(speed); }
  };

  const mergeSortRecursive = async (l, r) => {
    if (l < r) {
      let m = Math.floor((l + r) / 2);
      await mergeSortRecursive(l, m);
      await mergeSortRecursive(m + 1, r);
      await merge(l, m, r);
    }
  };

  await mergeSortRecursive(0, arr.length - 1);
  setHighlighted([]);
};

// ---------------- Quick Sort ----------------
export const quickSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];

  const partition = async (low, high) => {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      setHighlighted([j, high]);
      await sleep(speed);
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await sleep(speed);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await sleep(speed);
    return i + 1;
  };

  const quickSortRecursive = async (low, high) => {
    if (low < high) {
      let pi = await partition(low, high);
      await quickSortRecursive(low, pi - 1);
      await quickSortRecursive(pi + 1, high);
    }
  };

  await quickSortRecursive(0, arr.length - 1);
  setHighlighted([]);
};

// ---------------- Heap Sort ----------------
export const heapSort = async (array, setArray, setHighlighted, speed = 300) => {
  let arr = [...array];
  const n = arr.length;

  const heapify = async (n, i) => {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;

    if (largest !== i) {
      setHighlighted([i, largest]);
      await sleep(speed);
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      setArray([...arr]);
      await heapify(n, largest);
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    setArray([...arr]);
    await heapify(i, 0);
  }

  setHighlighted([]);
};
