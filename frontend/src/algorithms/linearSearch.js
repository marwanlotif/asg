export function linearSearchSteps(arr, target) {
  const steps = [];
  const a = [...arr];
  const t = Number(target);

  steps.push({
    array: [...a],
    highlighted: [],
    found: [],
    eliminated: [],
    explanation: `Starting Linear Search for target ${t} in [${a.join(', ')}]. We check each element one by one from left to right.`,
    codeLine: 0,
    isSearch: true,
  });

  for (let i = 0; i < a.length; i++) {
    steps.push({
      array: [...a],
      highlighted: [i],
      found: [],
      eliminated: [...Array(i).keys()],
      explanation: `Checking index ${i}: Is ${a[i]} === ${t}? ${a[i] === t ? '✅ Yes! Found it!' : '❌ No, moving on.'}`,
      codeLine: 2,
      isSearch: true,
    });

    if (a[i] === t) {
      steps.push({
        array: [...a],
        highlighted: [],
        found: [i],
        eliminated: [...Array(i).keys()],
        explanation: `🎉 Element ${t} found at index ${i}! Search complete.`,
        codeLine: 3,
        isSearch: true,
      });
      return steps;
    }
  }

  steps.push({
    array: [...a],
    highlighted: [],
    found: [],
    eliminated: [...Array(a.length).keys()],
    explanation: `❌ Element ${t} was not found in the array. Searched all ${a.length} elements.`,
    codeLine: 5,
    isSearch: true,
  });

  return steps;
}
