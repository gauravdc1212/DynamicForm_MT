// import type { FormValues } from "../schema/formSchema";

import type { FormValues } from "../schema/formSchema";

export type FieldType = "text" | "email" | "number" | "select";
// export interface ShowWhen {
//   field: keyof FormValues;
//   value: string;
// }
export interface ShowWhen {
  field: "role";
  value: string;
}
export interface formType {
  name: keyof FormValues;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  showWhen?: ShowWhen;
}
