export function mergeSortSteps(arr) {
  const steps = [];
  const a = [...arr];

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Merge Sort on [${a.join(', ')}]. Merge sort divides the array in half recursively, then merges sorted halves.`,
    codeLine: 0,
  });

  function mergeSort(arr, left, right) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    steps.push({
      array: [...a],
      highlighted: [...Array(right - left + 1).keys()].map(i => i + left),
      swapped: [],
      sorted: [],
      explanation: `Dividing subarray [${a.slice(left, right + 1).join(', ')}] (indices ${left}–${right}) at midpoint index ${mid}.`,
      codeLine: 2,
    });

    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(left, mid, right);
  }

  function merge(left, mid, right) {
    const leftArr = a.slice(left, mid + 1);
    const rightArr = a.slice(mid + 1, right + 1);

    steps.push({
      array: [...a],
      highlighted: [...Array(right - left + 1).keys()].map(i => i + left),
      swapped: [],
      sorted: [],
      explanation: `Merging left [${leftArr.join(', ')}] and right [${rightArr.join(', ')}].`,
      codeLine: 5,
    });

    let i = 0, j = 0, k = left;
    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...a],
        highlighted: [left + i, mid + 1 + j],
        swapped: [],
        sorted: [],
        explanation: `Comparing ${leftArr[i]} and ${rightArr[j]}. Picking ${leftArr[i] <= rightArr[j] ? leftArr[i] : rightArr[j]} as next element.`,
        codeLine: 6,
      });

      if (leftArr[i] <= rightArr[j]) {
        a[k++] = leftArr[i++];
      } else {
        a[k++] = rightArr[j++];
      }
      steps.push({
        array: [...a],
        highlighted: [],
        swapped: [k - 1],
        sorted: [],
        explanation: `Placed ${a[k - 1]} at index ${k - 1}. Temp merged: [${a.slice(left, k).join(', ')}].`,
        codeLine: 7,
      });
    }
    while (i < leftArr.length) { a[k++] = leftArr[i++]; }
    while (j < rightArr.length) { a[k++] = rightArr[j++]; }

    steps.push({
      array: [...a],
      highlighted: [],
      swapped: [],
      sorted: [...Array(right - left + 1).keys()].map(i => i + left),
      explanation: `Merged subarray: [${a.slice(left, right + 1).join(', ')}] is now sorted.`,
      codeLine: 8,
    });
  }

  mergeSort(a, 0, a.length - 1);

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [...Array(a.length).keys()],
    explanation: `✅ Merge Sort complete! The array is fully sorted: [${a.join(', ')}].`,
    codeLine: 10,
  });

  return steps;
}
