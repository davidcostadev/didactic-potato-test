import type { Request, Response } from 'express';
import { logger } from '../logger';
import { TodosService } from '../services/todos.service';

export const TodosController = {
  async list(req: Request, res: Response) {
    const data = await TodosService.list();
    res.json(data);
  },

  async create(req: Request, res: Response) {
    const { title } = req.body ?? {};
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ message: 'title is required' });
    }
    const data = await TodosService.create({ title });
    res.json(data);
  },

  async patch(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ message: 'invalid id' });
    }
    const data = await TodosService.patch(id, req.body ?? {});
    res.json(data);
  },

  async put(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ message: 'invalid id' });
    }
    const data = await TodosService.put(id, req.body ?? {});
    if (data && typeof data === 'object' && data.message === 'not found') {
      return res.status(404).json({ message: 'ToDo not found' });
    }
    res.json(data);
  },

  async remove(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (!Number.isFinite(id)) {
        return res.status(400).json({ message: 'invalid id' });
      }
      const data = await TodosService.remove(id);
      res.json(data);
    } catch (error) {
      logger.error({ err: error }, 'remove todo failed');
      return res.status(503).json({ message: 'Internal Server Error' });
    }
  },
};
