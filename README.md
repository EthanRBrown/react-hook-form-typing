# React Hook Form Typing Options

This demonstrates the two modalities of typing with dynamic form configuration.

A truly dynamic form implies runtime configuration data -- which means specific typing is not relevant...only configuration typing. See `src/dynaform.tsx` for implementation, and `src/App.tsx` for usage.

A type-aware generic form implies that some kind of type-specific customization is desired, which in turn implies that each type of form can (and should) receive its own specific type data. However, that doesn't stop you from using a discriminated union to "generically" handle such forms. This is my preferred approach: it is easier to read, easier to test, and more flexible. More verbose, yes, but verbosity is not always a bad thing. See `src/typeform.tsx` for an example, and `src/App.tsx` for usage.
