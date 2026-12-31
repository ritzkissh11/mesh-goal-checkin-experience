import { useEffect, useRef } from 'react';
import { ExternalLink, KeyResultIcon, KnowledgeHub, MenuCheck, ObjectiveIcon } from './icons';

export type CreateKind = 'objective' | 'goal';

/** "Add New" dropdown on the goals landing page (Figma 9546:210900). */
export function AddNewMenu({
  selected,
  onPick,
  onClose,
}: {
  selected: CreateKind | null;
  onPick: (k: CreateKind) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!ref.current?.contains(t) && !t.closest('.add-new-btn')) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    ref.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const item = (k: CreateKind, label: string, icon: JSX.Element) => (
    <button
      role="menuitem"
      className={`an-item ${selected === k ? 'selected' : ''}`}
      onClick={() => onPick(k)}
    >
      <span className="an-ico">{icon}</span>
      <span className="an-label">{label}</span>
      {selected === k && <span className="an-check"><MenuCheck /></span>}
    </button>
  );

  return (
    <div className="add-new-menu" role="menu" aria-label="Add new" ref={ref}>
      {item('objective', 'Objective', <ObjectiveIcon />)}
      {item('goal', 'Goal', <KeyResultIcon />)}
      <a className="an-kb" href="#" onClick={(e) => e.preventDefault()}>
        <span className="an-kb-ico"><KnowledgeHub /></span>
        <span className="an-kb-text">What is the difference between an objective and a goal?</span>
        <ExternalLink className="an-ext" />
      </a>
    </div>
  );
}
