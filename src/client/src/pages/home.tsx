import { TodoForm } from '../components/todo-form';
import { TodoList } from '../components/todo-list';
import { useTodos } from '../hooks/use-todos';

export function Home() {
  const todosState = useTodos();

  return (
    <div
      style={{
        maxWidth: 720,
        margin: '40px auto',
        padding: 16,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>ToDos</h1>
      <TodoForm onCreate={todosState.create} creating={todosState.creating} />
      <hr />
      <TodoList
        todos={todosState.todos}
        loading={todosState.loading}
        error={todosState.error}
        onToggle={todosState.toggle}
        onRename={todosState.rename}
        onDelete={todosState.remove}
        busyIds={todosState.busyIds}
      />
    </div>
  );
}
