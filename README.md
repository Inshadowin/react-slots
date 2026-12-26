# react-slots

Place an `Outlet` where content should appear, then use a `Portal` anywhere
deeper in the same wrapped tree to inject content there. A `Portal` renders
nothing at its source, so nested components can add content to an ancestor's
header, toolbar, or other outlet without threading it through props.

[![CI](https://github.com/Inshadowin/react-slots/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Inshadowin/react-slots/actions/workflows/ci.yml)

## API

### `createSlotContext<T = React.ReactNode>(name)`

Creates an isolated slot context and returns the following members. The
optional `T` type parameter controls the value accepted by `Portal` and the
`entry` type returned by `useSlots()`; it defaults to `React.ReactNode` and may
be any type:

```tsx
type Notice = { message: string };
const { Portal, useSlots, withSlotContext } = createSlotContext<Notice>('Page');

function NoticeList() {
  const slots = useSlots();
  if (slots === null) return null;

  return (
    <ul>
      {slots.map(({ id, entry }) => (
        <li key={id}>{entry.message}</li>
      ))}
    </ul>
  );
}

function NoticeSource() {
  return <Portal>{{ message: 'A typed slot value' }}</Portal>;
}

function Page() {
  return (
    <>
      <NoticeList />
      <NoticeSource />
    </>
  );
}

export default withSlotContext(Page);
```

- `Portal`: registers its children in the context.
- `Outlet`: renders all registered content, or nothing when there is no
  registered content. Use it only when the values are valid React children;
  otherwise render the typed values returned by `useSlots()` yourself.
- `useSlots()`: returns an array of `{ id, entry }` entries for registered
  content, or `null` when rendered outside its provider. An empty array means
  the component is in the provider but no content is registered. Use this hook
  when you need to render or otherwise process the entries yourself.
- `withSlotContext(Component)`: wraps a component with the context provider.
- `valuesContext`: the React context containing the current `{ id, entry }`
  entries. It defaults to `null` outside the provider and is provided with an
  array inside it.
- `registerContext`: the React context containing the registration function.
  The function accepts an entry and returns a cleanup function that unregisters
  it. It is provided by `Provider`; outside a provider, its default function is
  a no-op. These contexts are available for lower-level integrations; prefer
  `useSlots()` and `Portal` for typical usage.

## Installation

```sh
npm install react-slots
```

## Usage

Create a slot context once and use its `Portal`, `Outlet`, and
`withSlotContext` members:

```tsx
import React from 'react';
import { createSlotContext } from 'react-slots';

const { Portal, Outlet, withSlotContext } = createSlotContext('Page');

function DeepAction() {
  return (
    <Portal>
      <button type="button">Action from a nested component</button>
    </Portal>
  );
}

function NestedPageContent() {
  return (
    <section>
      <div>
        <DeepAction />
      </div>
    </section>
  );
}

function Page() {
  return (
    <>
      <header>
        <nav>
          <Outlet />
        </nav>
      </header>
      <main>
        <NestedPageContent />
      </main>
    </>
  );
}

export default withSlotContext(Page);
```

`withSlotContext` provides the shared context to the entire wrapped tree.
`Outlet` is the destination in the header, while `DeepAction` registers its
button several levels below it; the button appears in the header, not at its
source. Registered content is removed when its `Portal` unmounts.

## Development

```sh
npm test
npm run build
npm run build:demo
```

## Demo

```sh
npm install
npm start
```

The development demo is served at `http://localhost:5002`.
