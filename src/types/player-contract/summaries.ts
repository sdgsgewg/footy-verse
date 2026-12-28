import { PlayerContract } from "./database";

export type PlayerContractSummary = Pick<
  PlayerContract,
  "id" | "gross_salary" | "net_salary" | "contract_start" | "contract_end"
>;
