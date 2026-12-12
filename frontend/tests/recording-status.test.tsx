import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { RecordingStatus } from '../src/components/RecordingStatus';

afterEach(cleanup);
const defaults = { sessionId: null, error: null, lastVisitId: null, processingState: null };

it('shows recording only after the real capture state changes', () => {
  const view = render(<RecordingStatus microphone={{ ...defaults, state: 'waiting' }} />);
  expect(screen.getByText('Готов к разговору')).toBeVisible();
  expect(view.container.querySelector('.is-recording')).toBeNull();
  view.rerender(<RecordingStatus microphone={{ ...defaults, state: 'recording' }} />);
  expect(screen.getByText('Идёт запись')).toBeVisible();
  expect(view.container.querySelector('.is-recording')).not.toBeNull();
  view.rerender(<RecordingStatus microphone={{ ...defaults, state: 'closing' }} />);
  expect(screen.getByText(/последние 5 секунд/)).toBeVisible();
});
it('animates pending work and exposes completion without claiming recording', () => {
  const view = render(<RecordingStatus microphone={{ ...defaults, state: 'waiting', processingState: 'processing' }} />);
  expect(screen.getByText('Обрабатываем разговор')).toBeVisible();
  expect(view.container.querySelector('.is-recording')).toBeNull();
  view.rerender(<RecordingStatus microphone={{ ...defaults, state: 'waiting', processingState: 'done' }} />);
  expect(screen.getByText('✓ Последний отчёт готов')).toBeVisible();
});
