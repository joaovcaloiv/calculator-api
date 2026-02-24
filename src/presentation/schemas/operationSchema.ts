import { z } from "zod";

export const operationSchema = z.object({
  a: z.number({
    required_error: "Field 'a' is required",
    invalid_type_error: "Field 'a' must be a number",
  }),
  b: z.number({
    required_error: "Field 'b' is required",
    invalid_type_error: "Field 'b' must be a number",
  }),
});
