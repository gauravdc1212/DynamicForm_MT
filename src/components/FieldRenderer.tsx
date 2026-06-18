import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { formType } from "../types/form.types";
import type { FormValues } from "../schema/formSchema";

interface RendererProps {
  field: formType;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
}
const FieldRenderer = ({ field, register, errors }: RendererProps) => {
  return (
    <>
      <label>{field.label}</label>
      {field.type === "select" ? (
        <>
          <select {...register(field.name)}>
            <option value="">Select Role</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </>
      ) : (
        <input
          {...register(field.name)}
          type={field.type}
          placeholder={field.placeholder}
        />
      )}

      {errors[field.name] && <p>{errors[field.name]?.message as string}</p>}
    </>
  );
};

export default FieldRenderer;
