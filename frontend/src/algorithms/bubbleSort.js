/**
 * Bubble Sort — step generator
 * Returns an array of snapshots: { array, highlighted, swapped, sorted, explanation }
 */
export function bubbleSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sortedIndices = new Set();

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Bubble Sort on [${a.join(', ')}]. We'll repeatedly pass through the array, swapping adjacent elements that are out of order.`,
    codeLine: 0,
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...a],
        highlighted: [j, j + 1],
        swapped: [],
        sorted: [...sortedIndices],
        explanation: `Pass ${i + 1}: Comparing a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.${a[j] > a[j + 1] ? ' Since ' + a[j] + ' > ' + a[j + 1] + ', we need to swap.' : ' Already in order, no swap needed.'}`,
        codeLine: 3,
      });

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({
          array: [...a],
          highlighted: [],
          swapped: [j, j + 1],
          sorted: [...sortedIndices],
          explanation: `Swapped! Array is now [${a.join(', ')}].`,
          codeLine: 4,
        });
      }
    }
    sortedIndices.add(n - 1 - i);
    steps.push({
      array: [...a],
      highlighted: [],
      swapped: [],
      sorted: [...sortedIndices],
      explanation: `End of pass ${i + 1}. Element ${a[n - 1 - i]} is now in its correct final position (index ${n - 1 - i}).`,
      codeLine: 2,
    });
  }
  sortedIndices.add(0);

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [...Array(n).keys()],
    explanation: `✅ Bubble Sort complete! The array is fully sorted: [${a.join(', ')}].`,
    codeLine: 6,
  });

  return steps;
}
