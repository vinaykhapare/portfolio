import { BreakpointType, ProjectType } from '../types';
import clsx, { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BREAKPOINT_WIDTHS: Record<BreakpointType, number> = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/**
 * Returns the breakpoint's width in pixels
 */
export const getBreakpointsWidth = (breakpoint: BreakpointType): number => {
  return BREAKPOINT_WIDTHS[breakpoint] ?? 768;
};

/**
 * Generates a stable counter-based or random unique id
 */
let counter = 0;
export const getId = () => `uid-${++counter}-${Math.random().toString(36).slice(2, 7)}`;

/**
 * Returns the projects sorted by year descending without mutating input
 */
export const sortByYear = (projects: ProjectType[]): ProjectType[] => {
  return [...projects].sort((a, b) => b.year - a.year);
};

/**
 * Creates a shallow copy of an object omitting the specified keys
 */
export const omitKeys = <T extends Record<string, any>, K extends keyof T>(
  object: T,
  keys: K[]
): Omit<T, K> => {
  const shallow = { ...object };
  keys.forEach((key) => {
    delete shallow[key];
  });
  return shallow;
};

/**
 * Deprecated mutable removeKeys preserved for backwards compatibility
 */
export const removeKeys = <T>(object: T, keys: Array<keyof T>) => {
  keys.forEach((field) => delete object[field]);
};
