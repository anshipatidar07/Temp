import { TableMeta } from "@tanstack/react-table";
import { Transport } from "@/types/interfaces";

// Define the new, extended meta interface
declare module "@tanstack/react-table" {
  interface TableMeta<TData extends object> {
    updateData: (rowIndex: number, columnId: string, value: any) => void;
    updateGroupTitle: (oldTitle: string, newTitle: string) => void;
  }
}