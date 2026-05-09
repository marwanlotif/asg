export function selectionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sortedIndices = new Set();

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Selection Sort on [${a.join(', ')}]. We repeatedly find the minimum element and place it at the front.`,
    codeLine: 0,
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push({
      array: [...a],
      highlighted: [i],
      swapped: [],
      sorted: [...sortedIndices],
      explanation: `Pass ${i + 1}: Assuming index ${i} (value ${a[i]}) holds the minimum. Scanning the rest to verify.`,
      codeLine: 2,
    });

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...a],
        highlighted: [minIdx, j],
        swapped: [],
        sorted: [...sortedIndices],
        explanation: `Comparing current minimum ${a[minIdx]} (index ${minIdx}) with ${a[j]} (index ${j}). ${a[j] < a[minIdx] ? a[j] + ' is smaller — new minimum found!' : a[minIdx] + ' is still the minimum.'}`,
        codeLine: 4,
      });

      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({
        array: [...a],
        highlighted: [],
        swapped: [i, minIdx],
        sorted: [...sortedIndices],
        explanation: `Swapping minimum ${a[i]} into position ${i}. Array: [${a.join(', ')}].`,
        codeLine: 6,
      });
    } else {
      steps.push({
        array: [...a],
        highlighted: [],
        swapped: [],
        sorted: [...sortedIndices],
        explanation: `${a[i]} is already in position ${i}. No swap needed.`,
        codeLine: 6,
      });
    }

    sortedIndices.add(i);
  }
  sortedIndices.add(n - 1);

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [...Array(n).keys()],
    explanation: `✅ Selection Sort complete! The array is fully sorted: [${a.join(', ')}].`,
    codeLine: 8,
  });

  return steps;
}
