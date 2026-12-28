import { z } from "zod";

export const playerContractMutationSchema = z.object({
  contract_start: z.string(),
  contract_end: z.string(),
  gross_salary: z.number().nonnegative().min(0).nullable().optional(),
  net_salary: z.number().nonnegative().min(0).nullable().optional(),
});
