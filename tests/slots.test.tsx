import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { createSlotContext } from '../src/slots';

afterEach(cleanup);

describe('createSlotContext', () => {
  it('injects content from a nested Portal into an Outlet elsewhere in the tree', () => {
    const { Portal, Outlet, withSlotContext } = createSlotContext('Page');

    const DeepAction = () => (
      <Portal>
        <button type="button">Injected action</button>
      </Portal>
    );

    const Page = () => (
      <>
        <header>
          <Outlet />
        </header>
        <main>
          <section>
            <div>
              <DeepAction />
            </div>
          </section>
        </main>
      </>
    );

    const WrappedPage = withSlotContext(Page);
    render(<WrappedPage />);

    const header = screen.getByRole('banner');
    const action = screen.getByRole('button', { name: 'Injected action' });

    expect(header.contains(action)).toBe(true);
  });

  it('removes registered content when its Portal unmounts', () => {
    const { Portal, Outlet, withSlotContext } = createSlotContext('Page');

    const Page = () => {
      const [showPortal, setShowPortal] = useState(true);

      return (
        <>
          <header>
            <Outlet />
          </header>
          <button type="button" onClick={() => setShowPortal(false)}>
            Remove portal
          </button>
          {showPortal && (
            <Portal>
              <span>Temporary content</span>
            </Portal>
          )}
        </>
      );
    };

    const WrappedPage = withSlotContext(Page);
    render(<WrappedPage />);

    expect(screen.getByRole('banner').textContent).toBe('Temporary content');
    fireEvent.click(screen.getByRole('button', { name: 'Remove portal' }));
    expect(screen.getByRole('banner').textContent).toBe('');
  });

  it('supports non-ReactNode generic values through useSlots', () => {
    type Notice = { message: string };
    const { Portal, useSlots, withSlotContext } =
      createSlotContext<Notice>('Notices');

    const NoticeList = () => (
      <ul>
        {useSlots().map(({ id, entry }) => (
          <li key={id}>{entry.message}</li>
        ))}
      </ul>
    );

    const NoticeSource = () => <Portal>{{ message: 'Typed notice' }}</Portal>;

    const Page = () => (
      <>
        <NoticeList />
        <NoticeSource />
      </>
    );

    const WrappedPage = withSlotContext(Page);
    render(<WrappedPage />);

    expect(screen.getByText('Typed notice')).not.toBeNull();
  });
});
