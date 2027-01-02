import { z } from "zod";
import { nullableIdSchema } from "./primitives.schema";

export const playerContractMutationSchema = z.object({
  id: nullableIdSchema,
  contract_start: z.string(),
  contract_end: z.string(),
  gross_salary: z.number().nonnegative().min(0).nullable().optional(),
  net_salary: z.number().nonnegative().min(0).nullable().optional(),
});
