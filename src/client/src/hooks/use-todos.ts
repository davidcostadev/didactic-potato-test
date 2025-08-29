import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { createTodo, deleteTodo, fetchTodos, patchTodo, type TodoDTO } from '../lib/api';

export function useTodos() {
  const [todos, setTodos] = useState<TodoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyIds, setBusyIds] = useState<Set<number>>(new Set());
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchTodos()
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message || 'Failed to load');
        setLoading(false);
      });
  }, []);

  const create = useCallback(async (title: string) => {
    setCreating(true);
    try {
      await createTodo(title);
    } finally {
      setCreating(false);
    }
  }, []);

  const toggle = useCallback(async (id: number, next: boolean) => {
    setBusyIds((prev) => new Set(prev).add(id));
    try {
      await patchTodo(id, { done: next } as any);
    } finally {
      setBusyIds((prev) => {
        const nextSet = new Set(prev);
        nextSet.delete(id);
        return nextSet;
      });
    }
  }, []);

  const rename = useCallback(async (id: number, title: string) => {
    setBusyIds((prev) => new Set(prev).add(id));
    try {
      await patchTodo(id, { title });
    } finally {
      setBusyIds((prev) => {
        const nextSet = new Set(prev);
        nextSet.delete(id);
        return nextSet;
      });
    }
  }, []);

  const remove = useCallback(async (id: number) => {
    setBusyIds((prev) => new Set(prev).add(id));
    try {
      const res = await deleteTodo(id);
      if ('notFound' in res) {
        throw new Error('Item no longer exists');
      }
    } catch (e: any) {
      toast.error(e?.message || 'Failed to remove');
    } finally {
      setBusyIds((prev) => {
        const nextSet = new Set(prev);
        nextSet.delete(id);
        return nextSet;
      });
    }
  }, []);

  return {
    todos,
    loading,
    error,
    busyIds,
    creating,
    create,
    toggle,
    rename,
    remove,
  };
}
