import { useEffect, useState, type ChangeEvent, type HTMLAttributes } from "react"
import { useFormContext } from "../Form/Form";
import './Input.css'

interface InputFieldProps<T extends string> extends HTMLAttributes<HTMLInputElement> {
  value: string;
  disabled: boolean;
  label: string;
  name: T;
  placeholder: string;
  onChange: (e:ChangeEvent<HTMLInputElement>) => void;
  errors: Map<string, string[]>;
}

export function Input<T extends string>(props: Partial<InputFieldProps<T>>) {

  const formContext = useFormContext();

  const { 
    value = '',
    name = '',
    label = name,
    onChange,
    disabled = formContext ? !formContext.formActive : false,
    errors = formContext ? formContext.errors : new Map(),
    className,
    placeholder = 'Enter Text Here',
    ...rest
  } = props;

  const [dirtyValue, setDirtyValue] = useState(value); 

  const handleOnChange = (e:ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setDirtyValue(val);

    if (onChange) onChange(e)
  }

  useEffect(() => {
    if (formContext) 
      formContext.setForm({[name]: dirtyValue})
  }, [dirtyValue])

  return <div className="input--wrapper">
    <label htmlFor={name}>{label}
      <input 
        name={name}
        value={dirtyValue} 
        onChange={handleOnChange} 
        disabled={disabled}
        className={inputClassName(className, errors.get(name))}
        placeholder={placeholder}
        {...rest} />
    </label>
    {errors.get(name) && <div className="input--errors--container">
     <span>Please address the following errors</span>
     <ul>
        {errors.get(name).map((e: string, i: number) => <li key={`err_${i}`}>{e}</li>)}
     </ul>
    </div>}
  </div>
}

function inputClassName(className: string = '', errors:string[]) {
  if (errors) return `${className} errors`;
  return className;
}
