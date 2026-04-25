'use client';

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState
} from 'react';
import { StackItem } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { STORAGE_KEYS } from '@/lib/storage';

interface StackContextValue {
  stackItems: StackItem[];
  savedRepoIds: string[];
  compareRepoIds: string[];
  purpose: string;
  hydrated: boolean;
  addToStack: (repoId: string) => void;
  removeFromStack: (repoId: string) => void;
  moveInStack: (repoId: string, direction: 'up' | 'down') => void;
  markInstalled: (repoId: string) => void;
  isInStack: (repoId: string) => boolean;
  toggleSaved: (repoId: string) => void;
  isSaved: (repoId: string) => boolean;
  addToCompare: (repoId: string) => void;
  removeFromCompare: (repoId: string) => void;
  clearCompare: () => void;
  setPurpose: (value: string) => void;
}

const StackContext = createContext<StackContextValue | null>(null);

export function StackProvider({ children }: { children: ReactNode }) {
  const {
    value: stackItems,
    setValue: setStackItems,
    hydrated: stackHydrated
  } = useLocalStorage<StackItem[]>(STORAGE_KEYS.stack, []);
  const {
    value: savedRepoIds,
    setValue: setSavedRepoIds,
    hydrated: savedHydrated
  } = useLocalStorage<string[]>(STORAGE_KEYS.saved, []);
  const {
    value: compareRepoIds,
    setValue: setCompareRepoIds,
    hydrated: compareHydrated
  } = useLocalStorage<string[]>(STORAGE_KEYS.compare, []);
  const {
    value: purpose,
    setValue: setPurpose,
    hydrated: purposeHydrated
  } = useLocalStorage<string>(
    STORAGE_KEYS.collectionPurpose,
    'Build a lean Claude stack for product execution.'
  );

  const hydrated = stackHydrated && savedHydrated && compareHydrated && purposeHydrated;

  const addToStack = useCallback(
    (repoId: string) => {
      setStackItems((prev) => {
        if (prev.some((item) => item.repoId === repoId)) {
          return prev;
        }

        return [
          ...prev,
          {
            repoId,
            addedAt: new Date().toISOString(),
            installStatus: 'Queued'
          }
        ];
      });
    },
    [setStackItems]
  );

  const removeFromStack = useCallback(
    (repoId: string) => {
      setStackItems((prev) => prev.filter((item) => item.repoId !== repoId));
    },
    [setStackItems]
  );

  const moveInStack = useCallback(
    (repoId: string, direction: 'up' | 'down') => {
      setStackItems((prev) => {
        const index = prev.findIndex((item) => item.repoId === repoId);
        if (index === -1) return prev;
        if (prev.length <= 1) return prev;

        const newIndex =
          direction === 'up'
            ? index === 0
              ? prev.length - 1
              : index - 1
            : index === prev.length - 1
              ? 0
              : index + 1;

        const copy = [...prev];
        const [selected] = copy.splice(index, 1);
        copy.splice(newIndex, 0, selected);
        return copy;
      });
    },
    [setStackItems]
  );

  const markInstalled = useCallback(
    (repoId: string) => {
      setStackItems((prev) =>
        prev.map((item) =>
          item.repoId === repoId
            ? {
                ...item,
                installStatus: 'Installed'
              }
            : item
        )
      );
    },
    [setStackItems]
  );

  const isInStack = useCallback(
    (repoId: string) => {
      return stackItems.some((item) => item.repoId === repoId);
    },
    [stackItems]
  );

  const toggleSaved = useCallback(
    (repoId: string) => {
      setSavedRepoIds((prev) =>
        prev.includes(repoId) ? prev.filter((id) => id !== repoId) : [...prev, repoId]
      );
    },
    [setSavedRepoIds]
  );

  const isSaved = useCallback(
    (repoId: string) => {
      return savedRepoIds.includes(repoId);
    },
    [savedRepoIds]
  );

  const addToCompare = useCallback(
    (repoId: string) => {
      setCompareRepoIds((prev) => {
        if (prev.includes(repoId)) return prev;
        if (prev.length >= 3) return [...prev.slice(1), repoId];
        return [...prev, repoId];
      });
    },
    [setCompareRepoIds]
  );

  const removeFromCompare = useCallback(
    (repoId: string) => {
      setCompareRepoIds((prev) => prev.filter((id) => id !== repoId));
    },
    [setCompareRepoIds]
  );

  const clearCompare = useCallback(() => setCompareRepoIds([]), [setCompareRepoIds]);

  const contextValue = useMemo<StackContextValue>(
    () => ({
      stackItems,
      savedRepoIds,
      compareRepoIds,
      purpose,
      hydrated,
      addToStack,
      removeFromStack,
      moveInStack,
      markInstalled,
      isInStack,
      toggleSaved,
      isSaved,
      addToCompare,
      removeFromCompare,
      clearCompare,
      setPurpose
    }),
    [
      stackItems,
      savedRepoIds,
      compareRepoIds,
      purpose,
      hydrated,
      addToStack,
      removeFromStack,
      moveInStack,
      markInstalled,
      isInStack,
      toggleSaved,
      isSaved,
      addToCompare,
      removeFromCompare,
      clearCompare,
      setPurpose
    ]
  );

  return <StackContext.Provider value={contextValue}>{children}</StackContext.Provider>;
}

export function useStack() {
  const context = useContext(StackContext);

  if (!context) {
    throw new Error('useStack must be used within StackProvider');
  }

  return context;
}
