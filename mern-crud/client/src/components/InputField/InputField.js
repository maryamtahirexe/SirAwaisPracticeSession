import React from "react";
import { Icon } from "@iconify/react";

function InputField({
  text,
  placeholder,
  name,
  type,
  icon,
  value,
  onChange,
  errors,
  touched,
}) {
  return (
    <div class="flex flex-col mb-6">
      <label
        for="email"
        class="mb-1 text-xs sm:text-sm tracking-wide font-medium">
        {text}
      </label>
      <div class="relative">
        <div class="inline-flex items-center justify-center absolute left-0 top-0 h-full w-10 ">
          <Icon icon={icon} />
        </div>
        <input
          id="username"
          type={type}
          name={name}
          value={value}
          class="text-sm sm:text-base placeholder-gray-500 pl-10 pr-4 rounded-lg border border-gray-400 w-full py-2 focus:outline-none focus:border-blue-400"
          placeholder={placeholder}
          onChange={onChange}
        />
      </div>
      {errors && errors[name] && touched && touched[name] ? (
        <p className="text-red-600 text-[12px]">{errors[name]}</p>
      ) : null}
    </div>
  );
}

export default InputField;
