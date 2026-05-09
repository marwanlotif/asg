export function insertionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [0],
    explanation: `Starting Insertion Sort on [${a.join(', ')}]. The first element is trivially sorted. We insert each remaining element into its correct position.`,
    codeLine: 0,
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    steps.push({
      array: [...a],
      highlighted: [i],
      swapped: [],
      sorted: [...Array(i).keys()],
      explanation: `Picking up element ${key} (index ${i}) to insert into the sorted portion [${a.slice(0, i).join(', ')}].`,
      codeLine: 2,
    });

    while (j >= 0 && a[j] > key) {
      steps.push({
        array: [...a],
        highlighted: [j, j + 1],
        swapped: [],
        sorted: [...Array(i).keys()],
        explanation: `a[${j}]=${a[j]} > key=${key}, shifting ${a[j]} one position to the right.`,
        codeLine: 4,
      });
      a[j + 1] = a[j];
      j--;
      steps.push({
        array: [...a],
        highlighted: [j + 1],
        swapped: [j + 1, j + 2],
        sorted: [...Array(i).keys()],
        explanation: `Shifted. Array so far: [${a.join(', ')}].`,
        codeLine: 5,
      });
    }
    a[j + 1] = key;
    steps.push({
      array: [...a],
      highlighted: [],
      swapped: [j + 1],
      sorted: [...Array(i + 1).keys()],
      explanation: `Inserted ${key} at index ${j + 1}. Sorted portion: [${a.slice(0, i + 1).join(', ')}].`,
      codeLine: 6,
    });
  }

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [...Array(n).keys()],
    explanation: `✅ Insertion Sort complete! The array is fully sorted: [${a.join(', ')}].`,
    codeLine: 8,
  });

  return steps;
}
