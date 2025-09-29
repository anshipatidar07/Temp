import { TableMeta } from "@tanstack/react-table";
import { Transport } from "@/types/interfaces";

import { EventGuest } from "./interfaces";

declare module "@tanstack/react-table" {
  interface TableMeta<TData extends object> {
    updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => void;
    updateGroupTitle: (oldTitle: string, newTitle: string) => void;
  }
}