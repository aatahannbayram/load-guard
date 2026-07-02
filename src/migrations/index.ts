import * as migration_20260611_215804_initial from './20260611_215804_initial';
import * as migration_20260612_010358_aeo_seo_fields from './20260612_010358_aeo_seo_fields';
import * as migration_20260612_194533_add_service_detail_fields from './20260612_194533_add_service_detail_fields';
import * as migration_20260612_panel_fields from './20260612_panel_fields';
import * as migration_20260613_clinical_cycle from './20260613_clinical_cycle';
import * as migration_20260614_financial_crm from './20260614_financial_crm';
import * as migration_20260615_settings_analytics from './20260615_settings_analytics';
import * as migration_20260616_patient_satisfaction from './20260616_patient_satisfaction';
import * as migration_20260619_180756 from './20260619_180756';
import * as migration_20260619_183206 from './20260619_183206';

export const migrations = [
  {
    up: migration_20260611_215804_initial.up,
    down: migration_20260611_215804_initial.down,
    name: '20260611_215804_initial',
  },
  {
    up: migration_20260612_010358_aeo_seo_fields.up,
    down: migration_20260612_010358_aeo_seo_fields.down,
    name: '20260612_010358_aeo_seo_fields',
  },
  {
    up: migration_20260612_194533_add_service_detail_fields.up,
    down: migration_20260612_194533_add_service_detail_fields.down,
    name: '20260612_194533_add_service_detail_fields',
  },
  {
    up: migration_20260612_panel_fields.up,
    down: migration_20260612_panel_fields.down,
    name: '20260612_panel_fields',
  },
  {
    up: migration_20260613_clinical_cycle.up,
    down: migration_20260613_clinical_cycle.down,
    name: '20260613_clinical_cycle',
  },
  {
    up: migration_20260614_financial_crm.up,
    down: migration_20260614_financial_crm.down,
    name: '20260614_financial_crm',
  },
  {
    up: migration_20260615_settings_analytics.up,
    down: migration_20260615_settings_analytics.down,
    name: '20260615_settings_analytics',
  },
  {
    up: migration_20260616_patient_satisfaction.up,
    down: migration_20260616_patient_satisfaction.down,
    name: '20260616_patient_satisfaction',
  },
  {
    up: migration_20260619_180756.up,
    down: migration_20260619_180756.down,
    name: '20260619_180756',
  },
  {
    up: migration_20260619_183206.up,
    down: migration_20260619_183206.down,
    name: '20260619_183206'
  },
];
