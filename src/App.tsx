import { DynaForm } from './dynaform'
import { TypeForm } from './typeform'

export type TypeForm1Config = {
  kind: 'Form One'
  data: {
    name: string
    age: number
  }
}

export type TypeForm2Config = {
  kind: 'Form Two'
  data: {
    favoriteColor: string
    favoriteFood: string
  }
}

export type TypeFormConfig = TypeForm1Config | TypeForm2Config

function App() {
  // this is typesafe: the discriminated union will make sure that the field data is consistent
  // with the "kind" field
  const form1: TypeFormConfig = {
    kind: 'Form One',
    data: {
      name: '',
      age: 0,
    },
  }
  const form2: TypeFormConfig = {
    kind: 'Form Two',
    data: {
      favoriteColor: '',
      favoriteFood: '',
    },
  }
  return (
    <div className="flex flex-row max-w-4xl mx-auto mt-8 gap-8">
      <div>
        <h1 className="text-xl font-bold mb-4">DynaForm</h1>
        {/* Dynamic forms simply programmatically renders fields, so it's up to us to ensure we're passing
      the field data we want to pass in here...in other words, this is the point of type safety...
      but since DynaForm is fully based on runtime configuration, we can just map the typed data into
      configuration data. */}
        <div>
          <DynaForm fields={Object.entries(form1.data).map(([name, value]) => ({ name, label: name, value }))} />
          <DynaForm fields={Object.entries(form2.data).map(([name, value]) => ({ name, label: name, value }))} />
        </div>
      </div>
      <div>
        <h1 className="text-xl font-bold mb-4">TypeForm</h1>
        {/* Typed forms are intrinsically type-safe...see implementation for details. */}
        <div>
          <TypeForm formConfig={form1} />
          <TypeForm formConfig={form2} />
        </div>
      </div>
    </div>
  )
}

export default App
