import test from 'node:test';
import assert from 'node:assert/strict';
import {isMigrationFile} from './migration-utils.js';

test('accepts versioned migration filenames used by the repository and 14-digit timestamp versions',()=>{
 assert.equal(isMigrationFile('202612110001_initial_schema.sql'),true);
 assert.equal(isMigrationFile('202612110003_data_export_requests.sql'),true);
 assert.equal(isMigrationFile('20261211000301_add_index.sql'),true);
});

test('rejects unversioned or malformed SQL files',()=>{
 assert.equal(isMigrationFile('initial_schema.sql'),false);
 assert.equal(isMigrationFile('20261211001_bad.sql'),false);
 assert.equal(isMigrationFile('202612110001_bad.txt'),false);
});
