import { useState } from 'react';

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

type Props = {
  todo: Todo;
  onToggle: (id: number, next: boolean) => Promise<void>;
  onRename: (id: number, title: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  busy: boolean;
};

export function TodoItem({ todo, onToggle, onRename, onDelete, busy }: Props) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  async function commitRename() {
    const next = title.trim();
    if (next && next !== todo.title) {
      await onRename(todo.id, next);
    }
    setEditing(false);
  }

  return (
    <li style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '8px 0' }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => onToggle(todo.id, e.target.checked)}
      />
      {editing ? (
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={commitRename}
          onKeyDown={(e) => e.key === 'Enter' && commitRename()}
          disabled={busy}
          autoFocus
          style={{ flex: 1, padding: 4 }}
        />
      ) : (
        <>
          <span
            style={{
              flex: 1,
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: busy ? 0.6 : 1,
            }}
          >
            {todo.title}
          </span>
          <button
            onClick={() => {
              setTitle(todo.title);
              setEditing(true);
            }}
            disabled={busy}
          >
            Edit
          </button>
        </>
      )}
      <button onClick={() => onDelete(todo.id)}>Remove</button>
    </li>
  );
}
