export function quickSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const sortedIndices = new Set();

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [],
    pivot: [],
    explanation: `Starting Quick Sort on [${a.join(', ')}]. We pick a pivot, partition elements around it, and recursively sort each side.`,
    codeLine: 0,
  });

  function partition(low, high) {
    const pivot = a[high];
    let i = low - 1;

    steps.push({
      array: [...a],
      highlighted: [],
      swapped: [],
      sorted: [...sortedIndices],
      pivot: [high],
      explanation: `Partitioning [${a.slice(low, high + 1).join(', ')}]. Pivot = ${pivot} (index ${high}). Placing all elements < ${pivot} to the left.`,
      codeLine: 2,
    });

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...a],
        highlighted: [j],
        swapped: [],
        sorted: [...sortedIndices],
        pivot: [high],
        explanation: `Comparing a[${j}]=${a[j]} with pivot ${pivot}. ${a[j] <= pivot ? a[j] + ' ≤ pivot, moving to left partition.' : a[j] + ' > pivot, stays on right.'}`,
        codeLine: 4,
      });

      if (a[j] <= pivot) {
        i++;
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          steps.push({
            array: [...a],
            highlighted: [],
            swapped: [i, j],
            sorted: [...sortedIndices],
            pivot: [high],
            explanation: `Swapping a[${i}]=${a[i]} and a[${j}]=${a[j]}. Array: [${a.join(', ')}].`,
            codeLine: 5,
          });
        }
      }
    }

    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    const pivotPos = i + 1;
    sortedIndices.add(pivotPos);

    steps.push({
      array: [...a],
      highlighted: [],
      swapped: [pivotPos, high],
      sorted: [...sortedIndices],
      pivot: [],
      explanation: `Pivot ${a[pivotPos]} placed at its final position index ${pivotPos}. Left: [${a.slice(low, pivotPos).join(', ')}] | Right: [${a.slice(pivotPos + 1, high + 1).join(', ')}].`,
      codeLine: 6,
    });

    return pivotPos;
  }

  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high) {
      sortedIndices.add(low);
    }
  }

  quickSort(0, a.length - 1);

  steps.push({
    array: [...a],
    highlighted: [],
    swapped: [],
    sorted: [...Array(a.length).keys()],
    pivot: [],
    explanation: `✅ Quick Sort complete! The array is fully sorted: [${a.join(', ')}].`,
    codeLine: 8,
  });

  return steps;
}
