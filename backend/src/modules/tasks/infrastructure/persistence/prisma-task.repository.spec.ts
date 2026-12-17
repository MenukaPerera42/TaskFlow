import { describe, expect, it, vi } from 'vitest';
import { PrismaTaskRepository } from './prisma-task.repository.js';
import type { PrismaService } from '../../../../shared/infrastructure/database/prisma.service.js';

const id = 'task-id';
const userId = 'owner-id';

function setup() {
  const task = {
    findMany: vi.fn().mockResolvedValue([]),
    updateMany: vi.fn().mockResolvedValue({ count: 1 }),
    deleteMany: vi.fn().mockResolvedValue({ count: 1 }),
  };
  const repository = new PrismaTaskRepository({ task } as unknown as PrismaService);
  return { task, repository };
}

describe('task trash ownership', () => {
  it('scopes active and deleted lists to the owner', async () => {
    const { task, repository } = setup();
    await repository.findAllByUserId(userId);
    await repository.findDeletedByUserId(userId);
    expect(task.findMany).toHaveBeenNthCalledWith(1, expect.objectContaining({ where: { userId, deletedAt: null } }));
    expect(task.findMany).toHaveBeenNthCalledWith(2, expect.objectContaining({ where: { userId, deletedAt: { not: null } } }));
  });

  it('requires ownership and deleted state for restore and permanent delete', async () => {
    const { task, repository } = setup();
    await repository.restore(id, userId);
    await repository.permanentlyDelete(id, userId);
    expect(task.updateMany).toHaveBeenCalledWith(expect.objectContaining({ where: { id, userId, deletedAt: { not: null } }, data: { deletedAt: null } }));
    expect(task.deleteMany).toHaveBeenCalledWith({ where: { id, userId, deletedAt: { not: null } } });
  });

  it('soft deletes only an active owned task', async () => {
    const { task, repository } = setup();
    expect(await repository.delete(id, userId)).toBe(true);
    expect(task.updateMany).toHaveBeenCalledWith(expect.objectContaining({ where: { id, userId, deletedAt: null }, data: { deletedAt: expect.any(Date) } }));
    task.updateMany.mockResolvedValueOnce({ count: 0 });
    expect(await repository.delete(id, userId)).toBe(false);
  });
});
