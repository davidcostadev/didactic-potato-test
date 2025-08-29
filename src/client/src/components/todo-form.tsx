import { useState } from 'react';

type Props = {
  onCreate: (title: string) => Promise<void>;
  creating: boolean;
};

export function TodoForm({ onCreate, creating }: Props) {
  const [title, setTitle] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || creating) return;
    await onCreate(title.trim());
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New ToDo"
        style={{ flex: 1, padding: 8 }}
      />
      <button type="submit" disabled={!title.trim()}>
        Add
      </button>
    </form>
  );
}
