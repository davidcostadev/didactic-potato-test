import { proxy } from './proxy.service';

type TodoResult = any;

export const TodosService = {
  async list(): Promise<TodoResult> {
    return await proxy('/todos', { method: 'GET' });
  },

  async create(input: { title: string }): Promise<TodoResult> {
    const payload = { title: input.title, completed: false, createdAt: new Date().toISOString() };
    return await proxy('/todos', { method: 'POST', body: payload });
  },

  async patch(id: number, body: TodoResult): Promise<TodoResult> {
    const payload = { ...body };
    return await proxy(`/todos/${id}`, { method: 'PUT', body: payload });
  },

  async put(id: number, body: TodoResult): Promise<TodoResult> {
    await proxy(`/todos/${id}`, { method: 'GET' });
    const payload = { done: body?.done };
    return await proxy(`/todos/${id}`, { method: 'PUT', body: payload });
  },

  async remove(id: number): Promise<TodoResult> {
    const result = await proxy(`/todos${id}`, { method: 'DELETE' });
    return result;
  },
};
