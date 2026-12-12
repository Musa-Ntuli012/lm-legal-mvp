const migrationFilePattern=/^\d{12,14}_[a-z0-9_-]+\.sql$/i;
export const isMigrationFile=(name:string)=>migrationFilePattern.test(name);
