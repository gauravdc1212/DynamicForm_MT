import type { formType } from "../types/form.types";

export const formConfig: formType[] = [
  {
    name: "firstName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter Your Name",
  },
  {
    name: "email",
    label: "email",
    type: "email",
    placeholder: "Enter your mail",
  },
  {
    name: "role",
    label: "role",
    type: "select",
    options: ["Developer", "Designer", "Manager"],
  },
  {
    name: "programmingLanguage",
    label: "programmingLanguage",
    placeholder: "React,Angular,Vue",
    type: "text",
    showWhen: {
      field: "role",
      value: "Developer",
    },
  },
  {
    name: "designingTool",
    label: "designingTool",
    placeholder: "Figma, Adobe",
    type: "text",
    showWhen: {
      field: "role",
      value: "Designer",
    },
  },

  {
    name: "teamSize",
    label: "Team Size",
    placeholder: "Enter Your Team Size",
    type: "number",
    showWhen: {
      field: "role",
      value: "Manager",
    },
  },
];
