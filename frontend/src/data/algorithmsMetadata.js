export const algorithmsMetadata = {
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. Passes are repeated until no swaps are needed, indicating the list is sorted.',
    bestUseCase: 'Small datasets or nearly-sorted arrays. Rarely used in production.',
    pseudocode: `procedure bubbleSort(A):
  n = length(A)
  for i from 0 to n-2:           ← outer pass
    for j from 0 to n-i-2:       ← inner pass
      if A[j] > A[j+1]:          ← compare adjacent
        swap A[j] and A[j+1]     ← out of order, swap
    end for
  end for
end procedure`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break; // Already sorted
    }
}

int main() {
    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    codeLineMap: { 0: 5, 2: 6, 3: 7, 4: 8, 5: 9, 6: 14 },
  },

  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    description:
      'Selection Sort divides the array into a sorted and an unsorted region. It repeatedly selects the minimum element from the unsorted region and appends it to the sorted region.',
    bestUseCase: 'Useful when memory writes are costly, as it makes at most n swaps.',
    pseudocode: `procedure selectionSort(A):
  n = length(A)
  for i from 0 to n-2:
    minIdx = i                   ← assume current is min
    for j from i+1 to n-1:
      if A[j] < A[minIdx]:       ← found new min
        minIdx = j
    end for
    swap A[i] and A[minIdx]      ← place min at front
  end for
end procedure`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    selectionSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    codeLineMap: { 0: 5, 2: 7, 4: 9, 6: 12, 8: 18 },
  },

  'insertion-sort': {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'Sorting',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Insertion Sort builds the final sorted array one item at a time. It picks each element and inserts it into its correct position among the already-sorted elements to its left.',
    bestUseCase: 'Efficient for small datasets and nearly-sorted arrays. Used in practice for small subarrays (e.g., as base case in Timsort).',
    pseudocode: `procedure insertionSort(A):
  n = length(A)
  for i from 1 to n-1:
    key = A[i]                   ← element to insert
    j = i - 1
    while j >= 0 and A[j] > key: ← shift larger elements
      A[j+1] = A[j]              ← shift right
      j = j - 1
    A[j+1] = key                 ← insert in correct pos
  end for
end procedure`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6};
    insertionSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    codeLineMap: { 0: 5, 2: 7, 4: 9, 5: 10, 6: 12, 8: 18 },
  },

  'merge-sort': {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'Sorting',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    description:
      'Merge Sort is a divide-and-conquer algorithm that recursively splits the array in half, sorts each half, then merges them back together. Guaranteed O(n log n) in all cases.',
    bestUseCase: 'Large datasets where stable sorting is needed. Preferred for linked lists.',
    pseudocode: `procedure mergeSort(A, left, right):
  if left >= right: return
  mid = (left + right) / 2        ← find midpoint
  mergeSort(A, left, mid)          ← sort left half
  mergeSort(A, mid+1, right)       ← sort right half
  merge(A, left, mid, right)       ← combine halves

procedure merge(A, left, mid, right):
  L = A[left..mid], R = A[mid+1..right]
  i=0, j=0, k=left
  while i<|L| and j<|R|:
    pick smaller of L[i], R[j] → A[k++]
  copy remainder`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& arr, int l, int m, int r) {
    vector<int> L(arr.begin()+l, arr.begin()+m+1);
    vector<int> R(arr.begin()+m+1, arr.begin()+r+1);
    int i=0, j=0, k=l;
    while (i < L.size() && j < R.size())
        arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < L.size()) arr[k++] = L[i++];
    while (j < R.size()) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m+1, r);
    merge(arr, l, m, r);
}

int main() {
    vector<int> arr = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(arr, 0, arr.size()-1);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    codeLineMap: { 0: 14, 2: 17, 5: 5, 6: 9, 7: 10, 8: 11, 10: 22 },
  },

  'quick-sort': {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'Sorting',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    description:
      'Quick Sort picks a pivot element, partitions the array so elements less than the pivot are on the left and greater on the right, then recursively sorts each partition.',
    bestUseCase: 'General-purpose sorting. Fastest in practice for large random arrays due to cache efficiency.',
    pseudocode: `procedure quickSort(A, low, high):
  if low < high:
    pi = partition(A, low, high)  ← find pivot pos
    quickSort(A, low, pi-1)       ← sort left
    quickSort(A, pi+1, high)      ← sort right

procedure partition(A, low, high):
  pivot = A[high]                 ← last element as pivot
  i = low - 1
  for j from low to high-1:
    if A[j] <= pivot:             ← element ≤ pivot
      i++; swap(A[i], A[j])
  swap(A[i+1], A[high])          ← place pivot
  return i+1`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i+1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    vector<int> arr = {10, 80, 30, 90, 40, 50, 70};
    quickSort(arr, 0, arr.size()-1);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    codeLineMap: { 0: 17, 2: 5, 4: 8, 5: 10, 6: 13, 8: 24 },
  },

  'linear-search': {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'Searching',
    timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    stable: null,
    description:
      'Linear Search checks each element in the array one by one until the target is found or the array is exhausted. Works on unsorted arrays.',
    bestUseCase: 'Small or unsorted datasets, or when searching is done infrequently.',
    pseudocode: `procedure linearSearch(A, target):
  for i from 0 to length(A)-1:
    if A[i] == target:           ← check each element
      return i                   ← found at index i
    end if
  end for
  return -1                      ← not found`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target)    // Check each element
            return i;            // Found at index i
    }
    return -1;                   // Not found
}

int main() {
    vector<int> arr = {2, 4, 0, 1, 9};
    int target = 1;
    int result = linearSearch(arr, target);
    if (result != -1)
        cout << "Found at index " << result;
    else
        cout << "Not found";
    return 0;
}`,
    codeLineMap: { 0: 4, 2: 5, 3: 6, 5: 8 },
  },

  'binary-search': {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Searching',
    timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
    spaceComplexity: 'O(1)',
    stable: null,
    description:
      'Binary Search works on sorted arrays. It repeatedly halves the search space by comparing the target with the middle element, eliminating the half that cannot contain the target.',
    bestUseCase: 'Large sorted datasets. Extremely efficient — finds elements in millions-item arrays in ~20 steps.',
    pseudocode: `procedure binarySearch(A, target):
  low = 0, high = length(A) - 1
  while low <= high:
    mid = (low + high) / 2       ← find midpoint
    if A[mid] == target:         ← found!
      return mid
    else if A[mid] < target:     ← target is right
      low = mid + 1
    else:                        ← target is left
      high = mid - 1
  end while
  return -1                      ← not found`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target)  // Found
            return mid;
        else if (arr[mid] < target)
            low = mid + 1;       // Search right half
        else
            high = mid - 1;      // Search left half
    }
    return -1; // Not found
}

int main() {
    vector<int> arr = {1, 3, 5, 7, 9, 11, 13};
    int target = 7;
    int result = binarySearch(arr, target);
    if (result != -1)
        cout << "Found at index " << result;
    else
        cout << "Not found";
    return 0;
}`,
    codeLineMap: { 0: 5, 3: 7, 4: 8, 5: 11, 6: 13, 8: 15 },
  },
};

export const algorithmList = Object.values(algorithmsMetadata);

export const sortingAlgorithms = algorithmList.filter(a => a.category === 'Sorting');
export const searchingAlgorithms = algorithmList.filter(a => a.category === 'Searching');
