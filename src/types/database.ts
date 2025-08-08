export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
  command: string;
};

export type TransactionQuery = {
  text: string;
  params: any[];
};