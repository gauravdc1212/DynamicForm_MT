import { useForm } from "react-hook-form";
import { formConfig } from "../config/formConfig";
import FieldRenderer from "./FieldRenderer";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, type FormValues } from "../schema/formSchema";

const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    reset();
  };

  const watchedValue = watch();

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Employee Onboarding Form</h2>
        {formConfig?.map((field) => {
          if (field.showWhen) {
            const dependentValue = watchedValue[field.showWhen.field];
            if (dependentValue !== field.showWhen.value) {
              return null;
            }
          }
          return (
            <FieldRenderer
              key={field.name}
              field={field}
              register={register}
              errors={errors}
            />
          );
        })}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default DynamicForm;
