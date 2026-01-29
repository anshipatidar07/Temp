import { useSelector } from "react-redux";
import { RootState } from "../lib/store";

export const useAccess = () => {
    const { userRole } = useSelector((state: RootState) => state.event);
    
    // Normalize to uppercase just in case
    const role = userRole ? userRole.toUpperCase() : null;
  
    return {
      isReadOnly: role === "READ",
      canWrite: role === "WRITE" || role === "FULL",
      isFullAccess: role === "FULL",
      role: role
    };
  };