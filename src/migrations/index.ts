import * as migration_20260706_004142_initial_crm_schema from './20260706_004142_initial_crm_schema';
import * as migration_20260706_225748_add_settings_export_info from './20260706_225748_add_settings_export_info';
import * as migration_20260707_032742_add_deal_cost_price from './20260707_032742_add_deal_cost_price';

export const migrations = [
  {
    up: migration_20260706_004142_initial_crm_schema.up,
    down: migration_20260706_004142_initial_crm_schema.down,
    name: '20260706_004142_initial_crm_schema',
  },
  {
    up: migration_20260706_225748_add_settings_export_info.up,
    down: migration_20260706_225748_add_settings_export_info.down,
    name: '20260706_225748_add_settings_export_info',
  },
  {
    up: migration_20260707_032742_add_deal_cost_price.up,
    down: migration_20260707_032742_add_deal_cost_price.down,
    name: '20260707_032742_add_deal_cost_price'
  },
];
