import * as migration_20260611_215804_initial from './20260611_215804_initial';

export const migrations = [
  {
    up: migration_20260611_215804_initial.up,
    down: migration_20260611_215804_initial.down,
    name: '20260611_215804_initial'
  },
];
