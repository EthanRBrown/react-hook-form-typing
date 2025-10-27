import { useForm } from 'react-hook-form'

const BTN_CLS = 'bg-pink-700 text-white font-bold px-2 py-0.5 my-2 rounded-md'
const LABEL_CLS = 'mr-2'
const INPUT_CLS = 'border border-gray-200 px-2 my-0.5 mx-1'

export type DynaFormProps = {
  fields: Array<{
    name: string
    label: string
    value: string | number
    // initial value, type, etc.
  }>
}

/**
 * DynaForm doesn't need and couldn't possibly benefit from types: its rendered based on
 * runtime configuration data..."runtime" being the key word here.  Anything runtime is
 * not the purview of TypeScript.
 *
 * However, this IS still typesafe: the fields configuration is well-defined...and it's up
 * to the calling component to ensure that type-consistent data is being passed in.
 */
export function DynaForm(props: DynaFormProps) {
  const { fields } = props
  // it is nonsensical to try to type useForm here; we are not passing in typed data, only generic
  // field configurations
  const { register, handleSubmit } = useForm({
    defaultValues: Object.fromEntries(fields.map(f => [f.name, f.value])),
  })
  const onSubmit = handleSubmit(data => console.log(data))
  return (
    <form onSubmit={onSubmit}>
      {fields.map(f => (
        <div>
          <label className={LABEL_CLS}>{f.label}</label>
          <input className={INPUT_CLS} {...register(f.name)} />
        </div>
      ))}
      <input type="submit" value="SUBMIT" className={BTN_CLS} />
    </form>
  )
}
