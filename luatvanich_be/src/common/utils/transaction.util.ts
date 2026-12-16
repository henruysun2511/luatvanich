import { AsyncLocalStorage } from 'node:async_hooks';
import { DataSource, EntityManager, ObjectLiteral, Repository } from 'typeorm';

const context = new AsyncLocalStorage<EntityManager>();

export function inTransaction<T>(source: DataSource, operation: () => Promise<T>): Promise<T> {
  return context.getStore() ? operation() : source.transaction((manager) => context.run(manager, operation));
}

export function transactionalRepository<T extends ObjectLiteral>(repository: Repository<T>): Repository<T> {
  const manager = context.getStore();
  return manager ? manager.getRepository<T>(repository.target) : repository;
}
