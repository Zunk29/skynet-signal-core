import type { DTO } from '../api/client';
import './recording-status.css';

export function RecordingStatus({ microphone }: { microphone?: DTO<'MicrophoneStatus'> | null }) {
  const state = microphone?.state ?? 'offline';
  const recording = state === 'recording' || state === 'closing';
  const job = microphone?.processingState;
  const processing = !recording && !!job && ['queued', 'processing', 'retry'].includes(job);
  const tone = recording ? 'recording' : processing || state === 'starting' ? 'processing' : state === 'waiting' ? 'ready' : state === 'offline' || state === 'error' ? 'error' : 'idle';
  const title = recording ? 'Идёт запись' : processing ? 'Обрабатываем разговор' : ({ waiting: 'Готов к разговору', starting: 'Включаем микрофон', idle: 'Микрофон выключен', offline: 'Нет связи с микрофоном', error: 'Ошибка микрофона' }[state] ?? 'Микрофон');
  const detail = state === 'closing' ? 'Прощание распознано · сохраняем последние 5 секунд' : recording ? 'Приветствие распознано · разговор сохраняется' : processing ? 'Распознаём речь и готовим отчёт LLM' : state === 'waiting' ? 'Микрофон включён · скажите «Добрый день»' : state === 'starting' ? 'Подключаем устройство и распознавание приветствия' : state === 'offline' || state === 'error' ? 'Проверьте подключение устройства и службу микрофона' : 'Начните смену, чтобы включить запись';
  return <div className={`recording-status is-${tone}`} role="status" aria-live="polite" aria-atomic="true">
    <span className="recording-status-icon" aria-hidden="true" />
    <div><strong>{title}</strong><p>{detail}</p></div>
    {recording && <div className="recording-wave" aria-hidden="true"><i /><i /><i /><i /><i /></div>}
    {!recording && !processing && job && <small className="recording-result">{['done', 'reviewed'].includes(job) ? '✓ Последний отчёт готов' : job === 'needs_review' ? 'Последний разбор требует проверки' : job === 'failed' ? 'Не удалось обработать последний разговор' : ''}</small>}
  </div>;
}
