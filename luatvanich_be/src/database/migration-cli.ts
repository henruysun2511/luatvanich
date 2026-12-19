import 'reflect-metadata';
import { join } from 'path';
import { DataSource } from 'typeorm';

/** Runs compiled migrations from the same image as the API. */
export function createMigrationDataSource(): DataSource {
  for (const name of ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASS']) {
    if (!process.env[name]) throw new Error(`Missing required database setting: ${name}`);
  }
  const port = Number(process.env.DB_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid DB_PORT');
  return new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    schema: 'public',
    extra: { options: '-c search_path=public' },
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    migrations: [join(__dirname, 'migrations', '*.js')],
    entities: [],
    installExtensions: false,
    synchronize: false,
    logging: false,
  });
}

export function assertMigrationHistorySafe(tableCount: number, historyCount: number): void {
  if (tableCount > 0 && historyCount === 0) {
    throw new Error(
      'Migration history is empty but application tables exist. Stop and reconcile the schema and baseline manually; no migration was run.',
    );
  }
}

async function inspect(source: DataSource) {
  const tableResult = await source.query(`
    SELECT count(*)::int AS count
    FROM pg_catalog.pg_class c
    JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')
      AND c.relname NOT IN ('migrations', 'typeorm_metadata')
  `);
  const exists = await source.query("SELECT to_regclass('public.migrations') AS name");
  const history: Array<{ name: string }> = exists[0].name
    ? await source.query('SELECT name FROM public.migrations ORDER BY timestamp, id')
    : [];
  const executed = new Set(history.map((row) => row.name));
  const available = source.migrations
    .map((migration) => migration.name || migration.constructor.name)
    .sort((left, right) => left.slice(-13).localeCompare(right.slice(-13)));
  return { tableCount: Number(tableResult[0].count), history, executed, available };
}

async function main(): Promise<void> {
  const action = process.argv[2];
  if (action !== 'status' && action !== 'run') throw new Error('Usage: migration-cli.js status|run');
  const source = createMigrationDataSource();
  await source.initialize();
  const runner = source.createQueryRunner();
  let locked = false;
  try {
    if (action === 'run') {
      await runner.connect();
      const result = await runner.query('SELECT pg_try_advisory_lock($1) AS locked', [1735284601]);
      locked = Boolean(result[0].locked);
      if (!locked) throw new Error('Another migration is already running');
    }
    const state = await inspect(source);
    console.log(`Application tables: ${state.tableCount}; recorded migrations: ${state.history.length}`);
    for (const name of state.available) console.log(`${state.executed.has(name) ? '[applied]' : '[pending]'} ${name}`);
    const unknown = state.history.filter((row) => !state.available.includes(row.name));
    for (const row of unknown) console.log(`[not in image] ${row.name}`);
    if (state.tableCount > 0 && state.history.length === 0) {
      console.warn('WARNING: Existing tables have no migration history; a reviewed baseline is required.');
    }
    if (action === 'run') {
      assertMigrationHistorySafe(state.tableCount, state.history.length);
      if (!state.available.length) throw new Error('No migrations found in this image');
      if (unknown.length) throw new Error('Database history contains migrations not present in this image');
      const applied = await source.runMigrations({ transaction: 'all' });
      console.log(`Applied migrations: ${applied.length}`);
    }
  } finally {
    if (locked) await runner.query('SELECT pg_advisory_unlock($1)', [1735284601]);
    if (!runner.isReleased) await runner.release();
    await source.destroy();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(`Migration failed: ${error instanceof Error ? error.message : 'unknown error'}`);
    process.exitCode = 1;
  });
}
