import React from 'react';

// 1. Define the Types
export interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
  className?: string;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  isLoading?: boolean;
}

// 2. The Main Component that matches your UserTable.tsx usage
export function Table<T extends { id: string | number }>({
  data,
  columns,
  onRowClick,
  isLoading
}: TableProps<T>) {
  if (isLoading) {
    return (
      <div className="w-full animate-pulse border rounded-lg">
        <div className="h-12 bg-gray-100" />
        <div className="h-64 bg-white" />
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full caption-bottom text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr className="transition-colors hover:bg-slate-100/50">
            {columns.map((col, i) => (
              <th 
                key={i} 
                className={`h-12 px-4 text-left align-middle font-medium text-slate-500 ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="p-8 text-center text-slate-500">
                No results found.
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr
                key={item.id}
                onClick={() => onRowClick?.(item)}
                className={`transition-colors hover:bg-slate-50/50 ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
              >
                {columns.map((col, i) => (
                  <td key={i} className={`p-4 align-middle ${col.className || ''}`}>
                    {col.cell ? col.cell(item) : col.accessorKey ? String(item[col.accessorKey]) : null}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// Keep the others for Shadcn compatibility
export const TableHeader = ({ children }: { children: React.ReactNode }) => <thead>{children}</thead>;
export const TableRow = ({ children }: { children: React.ReactNode }) => <tr>{children}</tr>;
export const TableHead = ({ children }: { children: React.ReactNode }) => <th>{children}</th>;
export const TableBody = ({ children }: { children: React.ReactNode }) => <tbody>{children}</tbody>;
export const TableCell = ({ children }: { children: React.ReactNode }) => <td>{children}</td>;