import { useState } from 'react';
import { createRoot } from 'react-dom/client';

import { createSlotContext } from '../src';

const { Portal, useSlots, withSlotContext } = createSlotContext('Demo');

const SlotOutlet = () => <div className="outlet">{useSlots()}</div>;

const ChildComponent = () => {
  return (
    <Portal>
      <div className="slot-content">
        <strong>Optional announcement</strong>
        <span>This slot is mounted conditionally</span>
      </div>
    </Portal>
  );
};

const DemoPage = () => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <main className="page">
      <h1>react-slots demo</h1>
      <p>
        The content registered below is rendered in the blue slot outlet above.
      </p>
      <SlotOutlet />

      <section className="body-content">
        <p>This is the component that registers the content:</p>
        <Portal>
          <div className="slot-content">
            <strong>Registered header content</strong>
            <span>Rendered by useSlots()</span>
          </div>
        </Portal>

        <button
          onClick={() => setShowAnnouncement(value => !value)}
          type="button"
        >
          {showAnnouncement ? 'Remove' : 'Add'} announcement slot
        </button>
        {showAnnouncement && <ChildComponent />}
      </section>
    </main>
  );
};

const Demo = withSlotContext(DemoPage);
const root = createRoot(document.getElementById('root')!);
root.render(<Demo />);
