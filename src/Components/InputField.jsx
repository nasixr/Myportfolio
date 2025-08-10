import { Field, ErrorMessage } from "formik";

// eslint-disable-next-line react/prop-types
export default function InputField({ Label, ID }) {
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={ID} className="text-xs xl:text-2xl">
        {Label}
      </label>
      <Field
        type="text"
        name={ID}
        id={ID}
        className="rounded-lg border border-black p-2 xl:h-[4.0625rem]"
      />
      <ErrorMessage name={ID} component="div" className="text-red-500" />
    </div>
  );
}
