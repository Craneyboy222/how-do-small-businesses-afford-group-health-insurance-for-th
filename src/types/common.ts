/* Common types */

/**
 * Represents a generic key-value pair object.
 */
export interface KeyValue<T> {
  [key: string]: T;
}

/**
 * Represents a date range.
 */
export interface DateRange {
  start: Date;
  end: Date;
}
