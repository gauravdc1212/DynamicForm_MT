import { z } from "zod";

const baseForm = z.object({
  firstName: z.string().min(3, "Name Required 3 letter"),

  email: z.string().email("Email Must be Required"),

  role: z.string().min(1, "Selected Minimum 1 Role"),

  programmingLanguage: z.string().optional(),

  designingTool: z.string().optional(),

  teamSize: z.string().optional(),
});

export const formSchema = baseForm.superRefine((data, ctx) => {
  if (data.role === "Developer" && !data.programmingLanguage) {
    ctx.addIssue({
      code: "custom",
      path: ["programmingLanguage"],
      message: "Add minimum 1 Skill",
    });
  }

  if (data.role === "Designer" && !data.designingTool) {
    ctx.addIssue({
      code: "custom",
      path: ["designingTool"],
      message: "Add minimum 1 Tool",
    });
  }

  if (data.role === "Manager" && !data.teamSize) {
    ctx.addIssue({
      code: "custom",
      path: ["teamSize"],
      message: "Please Fill this Field",
    });
  }
});

export type FormValues = z.infer<typeof formSchema>;
