import * as migration_20260828_200810_initial from './20260828_200810_initial';
import * as migration_20260828_213400_add_pages_and_contact from './20260828_213400_add_pages_and_contact';
import * as migration_20260904_190832_add_views_column from './20260904_190832_add_views_column';
import * as migration_20260904_192244_add_subscribers from './20260904_192244_add_subscribers';
import * as migration_20260911_043520_add_comments_and_subscriber_consent from './20260911_043520_add_comments_and_subscriber_consent';
import * as migration_20260917_135936_remove_flows_and_summary from './20260917_135936_remove_flows_and_summary';
import * as migration_20260919_053358_remove_company_tab from './20260919_053358_remove_company_tab';
import * as migration_20260919_060447_add_articles from './20260919_060447_add_articles';
import * as migration_20261008_091855_add_newsletter_sends from './20261008_091855_add_newsletter_sends';
import * as migration_20261014_113040_add_postal_address from './20261014_113040_add_postal_address';
import * as migration_20261107_084701_resend_tracking from './20261107_084701_resend_tracking';
import * as migration_20261119_090000_unique_views from './20261119_090000_unique_views';
import * as migration_20261121_090000_fingerprint from './20261121_090000_fingerprint';
import * as migration_20261203_090000_responsive_images from './20261203_090000_responsive_images';

export const migrations = [
  {
    up: migration_20260828_200810_initial.up,
    down: migration_20260828_200810_initial.down,
    name: '20260828_200810_initial',
  },
  {
    up: migration_20260828_213400_add_pages_and_contact.up,
    down: migration_20260828_213400_add_pages_and_contact.down,
    name: '20260828_213400_add_pages_and_contact',
  },
  {
    up: migration_20260904_190832_add_views_column.up,
    down: migration_20260904_190832_add_views_column.down,
    name: '20260904_190832_add_views_column',
  },
  {
    up: migration_20260904_192244_add_subscribers.up,
    down: migration_20260904_192244_add_subscribers.down,
    name: '20260904_192244_add_subscribers',
  },
  {
    up: migration_20260911_043520_add_comments_and_subscriber_consent.up,
    down: migration_20260911_043520_add_comments_and_subscriber_consent.down,
    name: '20260911_043520_add_comments_and_subscriber_consent',
  },
  {
    up: migration_20260917_135936_remove_flows_and_summary.up,
    down: migration_20260917_135936_remove_flows_and_summary.down,
    name: '20260917_135936_remove_flows_and_summary',
  },
  {
    up: migration_20260919_053358_remove_company_tab.up,
    down: migration_20260919_053358_remove_company_tab.down,
    name: '20260919_053358_remove_company_tab',
  },
  {
    up: migration_20260919_060447_add_articles.up,
    down: migration_20260919_060447_add_articles.down,
    name: '20260919_060447_add_articles',
  },
  {
    up: migration_20261008_091855_add_newsletter_sends.up,
    down: migration_20261008_091855_add_newsletter_sends.down,
    name: '20261008_091855_add_newsletter_sends',
  },
  {
    up: migration_20261014_113040_add_postal_address.up,
    down: migration_20261014_113040_add_postal_address.down,
    name: '20261014_113040_add_postal_address',
  },
  {
    up: migration_20261107_084701_resend_tracking.up,
    down: migration_20261107_084701_resend_tracking.down,
    name: '20261107_084701_resend_tracking'
  },
  {
    up: migration_20261119_090000_unique_views.up,
    down: migration_20261119_090000_unique_views.down,
    name: '20261119_090000_unique_views',
  },
  {
    up: migration_20261121_090000_fingerprint.up,
    down: migration_20261121_090000_fingerprint.down,
    name: '20261121_090000_fingerprint',
  },
  {
    up: migration_20261203_090000_responsive_images.up,
    down: migration_20261203_090000_responsive_images.down,
    name: '20261203_090000_responsive_images',
  },
];
