import { useState, useRef, useCallback, useEffect } from 'react';
import { bubbleSortSteps } from '../algorithms/bubbleSort';
import { selectionSortSteps } from '../algorithms/selectionSort';
import { insertionSortSteps } from '../algorithms/insertionSort';
import { mergeSortSteps } from '../algorithms/mergeSort';
import { quickSortSteps } from '../algorithms/quickSort';
import { linearSearchSteps } from '../algorithms/linearSearch';
import { binarySearchSteps } from '../algorithms/binarySearch';

const STEP_GENERATORS = {
  'bubble-sort': (arr) => bubbleSortSteps(arr),
  'selection-sort': (arr) => selectionSortSteps(arr),
  'insertion-sort': (arr) => insertionSortSteps(arr),
  'merge-sort': (arr) => mergeSortSteps(arr),
  'quick-sort': (arr) => quickSortSteps(arr),
  'linear-search': (arr, target) => linearSearchSteps(arr, target),
  'binary-search': (arr, target) => binarySearchSteps(arr, target),
};

export function useVisualizer() {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 0.5 | 1 | 1.5 | 2
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef(null);

  const currentStepData = steps[currentStep] || null;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const totalSteps = steps.length;

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    const delay = Math.round(1000 / speed);
    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          stopAutoPlay();
          return prev;
        }
        return prev + 1;
      });
    }, delay);
    setIsPlaying(true);
  }, [speed, steps.length, stopAutoPlay]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopAutoPlay();
    } else {
      if (currentStep >= steps.length - 1) {
        setCurrentStep(0);
      }
      startAutoPlay();
    }
  }, [isPlaying, currentStep, steps.length, stopAutoPlay, startAutoPlay]);

  const nextStep = useCallback(() => {
    stopAutoPlay();
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  }, [steps.length, stopAutoPlay]);

  const prevStep = useCallback(() => {
    stopAutoPlay();
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, [stopAutoPlay]);

  const reset = useCallback(() => {
    stopAutoPlay();
    setCurrentStep(0);
  }, [stopAutoPlay]);

  const visualize = useCallback((algorithmId, array, target) => {
    stopAutoPlay();
    const generator = STEP_GENERATORS[algorithmId];
    if (!generator) return;
    const newSteps = generator(array, target);
    setSteps(newSteps);
    setCurrentStep(0);
    setHasStarted(true);
  }, [stopAutoPlay]);

  // Update interval when speed changes while playing
  useEffect(() => {
    if (isPlaying) {
      startAutoPlay();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed]);

  // Cleanup on unmount
  useEffect(() => () => stopAutoPlay(), [stopAutoPlay]);

  return {
    steps,
    currentStep,
    currentStepData,
    totalSteps,
    isFirstStep,
    isLastStep,
    isPlaying,
    speed,
    setSpeed,
    hasStarted,
    visualize,
    nextStep,
    prevStep,
    reset,
    togglePlay,
  };
}
