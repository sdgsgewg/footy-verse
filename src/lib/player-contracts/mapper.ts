import {
  DbPlayerContractDetailRow,
  PlayerContractDetailResponse,
  PlayerContractEditResponse,
} from "@/types/player-contract";

export function mapPlayerContractEditResponse(
  playerContract: DbPlayerContractDetailRow,
): PlayerContractEditResponse {
  const { gross_salary, net_salary, contract_start, contract_end } =
    playerContract;

  return {
    grossSalary: gross_salary,
    netSalary: net_salary,
    contractStart: contract_start,
    contractEnd: contract_end,
  };
}

export function mapPlayerContractDetailResponse(
  playerContract: DbPlayerContractDetailRow,
): PlayerContractDetailResponse {
  const { id, gross_salary, net_salary, contract_start, contract_end } =
    playerContract;

  return {
    id,
    grossSalary: gross_salary,
    netSalary: net_salary,
    contractStart: contract_start,
    contractEnd: contract_end,
  };
}
