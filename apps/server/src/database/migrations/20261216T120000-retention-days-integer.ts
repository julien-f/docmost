import { type Kysely, sql } from 'kysely';

// int8 columns come back from pg as strings, so the retention days reached the
// server and the client as text ("30") instead of numbers.
export async function up(db: Kysely<any>): Promise<void> {
  // Raw SQL: Kysely's setDataType has no USING. Clamping keeps an out-of-range
  // value from failing the migration, which runs at boot.
  await sql`
    alter table workspaces
      alter column trash_retention_days type integer
        using least(trash_retention_days, 2147483647),
      alter column audit_retention_days type integer
        using least(audit_retention_days, 2147483647)
  `.execute(db);
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema
    .alterTable('workspaces')
    .alterColumn('trash_retention_days', (col) => col.setDataType('int8'))
    .alterColumn('audit_retention_days', (col) => col.setDataType('int8'))
    .execute();
}
