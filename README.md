# react-slots

React context-based slots let components register content in one part of a
component tree and render it elsewhere within the same slot context.

## Installation

```sh
npm install react-slots
```

## Usage

Create a slot context once and use its `Portal`, `useSlots`, and
`withSlotContext` members:

```tsx
import React from 'react';
import { createSlotContext } from 'react-slots';

const { Portal, useSlots, withSlotContext } = createSlotContext('Page');

function SlotOutlet() {
  return <header>{useSlots()}</header>;
}

function Page() {
  return (
    <>
      <SlotOutlet />
      <main>
        <Portal>
          <h1>Registered from the page content</h1>
        </Portal>
      </main>
    </>
  );
}

export default withSlotContext(Page);
```

`withSlotContext` provides the context to the wrapped component. Mount
`Portal` components anywhere inside it; their children are rendered by
`useSlots`. Registered content is removed when its `Portal` unmounts.
`useSlots` returns `null` while no content is registered.

## API

### `createSlotContext(name)`

Creates an isolated slot context and returns:

- `Portal`: registers its children in the context.
- `useSlots()`: returns the registered content for rendering.
- `withSlotContext(Component)`: wraps a component with the context provider.

## Demo

```sh
npm install
npm start
```

The development demo is served at `http://localhost:5002`.
