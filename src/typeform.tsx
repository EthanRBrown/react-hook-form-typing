import { useForm } from 'react-hook-form'
import type { TypeForm1Config, TypeForm2Config, TypeFormConfig } from './App'

const BTN_CLS = 'bg-pink-700 text-white font-bold px-2 py-0.5 my-2 rounded-md'
const LABEL_CLS = 'mr-2'
const INPUT_CLS = 'border border-gray-200 px-2 my-0.5 mx-1'

export type TypeFormProps = {
  formConfig: TypeFormConfig
}

/**
 * TypeForm is fully type-safe.
 */
export function TypeForm(props: TypeFormProps) {
  const { formConfig } = props
  switch (formConfig.kind) {
    case 'Form One':
      return <TypeForm1 formConfig={formConfig} /> // try changing to TypeForm2
    case 'Form Two':
      return <TypeForm2 formConfig={formConfig} />
  }
}

type TypeForm1Props = {
  formConfig: TypeForm1Config // try changing to TypeForm2
}
function TypeForm1(args: TypeForm1Props) {
  const { formConfig } = args
  // try changing to TypeForm2Config below
  const { register, handleSubmit } = useForm<TypeForm1Config['data']>({ defaultValues: formConfig.data })
  const onSubmit = handleSubmit(data => console.log(data))
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label className={LABEL_CLS}>Name</label>
        <input className={INPUT_CLS} {...register('name')} /> {/* try using 'favoriteColor' */}
      </div>
      <div>
        <label className={LABEL_CLS}>Age</label>
        <input className={INPUT_CLS} {...register('age')} />
      </div>
      <input type="submit" value="SUBMIT" className={BTN_CLS} />
    </form>
  )
}

type TypeForm2Props = {
  formConfig: TypeForm2Config
}
function TypeForm2(args: TypeForm2Props) {
  const { formConfig } = args
  const { register, handleSubmit } = useForm<TypeForm2Config['data']>({ defaultValues: formConfig.data })
  const onSubmit = handleSubmit(data => console.log(data))
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label className={LABEL_CLS}>Favorite Color</label>
        <input className={INPUT_CLS} {...register('favoriteColor')} />
      </div>
      <div>
        <label className={LABEL_CLS}>Favorite Food</label>
        <input className={INPUT_CLS} {...register('favoriteFood')} />
      </div>
      <input type="submit" value="SUBMIT" className={BTN_CLS} />
    </form>
  )
}
