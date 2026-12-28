// API Response DTO

// Player Contract List

export interface PlayerContractListItem {
  id: string;
  contractStart: string;
  contractEnd: string;
  grossSalary: number | null;
  netSalary: number | null;
}

// Player Contract Detail

// Model for Edit

export interface PlayerContractEditResponse {
  contractStart: string;
  contractEnd: string;
  grossSalary: number | null;
  netSalary: number | null;
}

// Model View Detail

export interface PlayerContractDetailResponse {
  id: string;
  contractStart: string;
  contractEnd: string;
  grossSalary: number | null;
  netSalary: number | null;
}
