export function binarySearchSteps(arr, target) {
  const steps = [];
  let a = [...arr];
  const t = Number(target);
  let wasSorted = false;

  // Check if sorted
  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] > a[i + 1]) { wasSorted = true; break; }
  }

  if (wasSorted) {
    a = [...a].sort((x, y) => x - y);
    steps.push({
      array: [...a],
      highlighted: [],
      found: [],
      eliminated: [],
      explanation: `⚠️ Binary Search requires a sorted array. Auto-sorted your input to [${a.join(', ')}] before searching for ${t}.`,
      codeLine: 0,
      isSearch: true,
      autoSorted: true,
    });
  } else {
    steps.push({
      array: [...a],
      highlighted: [],
      found: [],
      eliminated: [],
      explanation: `Starting Binary Search for ${t} in sorted array [${a.join(', ')}]. We repeatedly halve the search space.`,
      codeLine: 0,
      isSearch: true,
    });
  }

  let low = 0, high = a.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const eliminated = [...Array(a.length).keys()].filter(i => i < low || i > high);

    steps.push({
      array: [...a],
      highlighted: [mid],
      found: [],
      eliminated,
      searchRange: [low, high],
      explanation: `Search range: indices [${low}, ${high}]. Midpoint = index ${mid}, value = ${a[mid]}. Is ${a[mid]} === ${t}?`,
      codeLine: 3,
      isSearch: true,
    });

    if (a[mid] === t) {
      steps.push({
        array: [...a],
        highlighted: [],
        found: [mid],
        eliminated,
        explanation: `🎉 Element ${t} found at index ${mid}! Binary search complete in O(log n) time.`,
        codeLine: 4,
        isSearch: true,
      });
      return steps;
    } else if (a[mid] < t) {
      steps.push({
        array: [...a],
        highlighted: [],
        found: [],
        eliminated: [...Array(a.length).keys()].filter(i => i < low || i > high || i <= mid),
        explanation: `${a[mid]} < ${t}, so target must be in the RIGHT half. Discarding left side (indices 0–${mid}).`,
        codeLine: 5,
        isSearch: true,
      });
      low = mid + 1;
    } else {
      steps.push({
        array: [...a],
        highlighted: [],
        found: [],
        eliminated: [...Array(a.length).keys()].filter(i => i < low || i > high || i >= mid),
        explanation: `${a[mid]} > ${t}, so target must be in the LEFT half. Discarding right side (indices ${mid}–${a.length - 1}).`,
        codeLine: 6,
        isSearch: true,
      });
      high = mid - 1;
    }
  }

  steps.push({
    array: [...a],
    highlighted: [],
    found: [],
    eliminated: [...Array(a.length).keys()],
    explanation: `❌ Element ${t} not found. The search space is empty — element doesn't exist in the array.`,
    codeLine: 8,
    isSearch: true,
  });

  return steps;
}
