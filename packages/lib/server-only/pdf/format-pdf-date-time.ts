// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import type { I18n, MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import type { DateTimeFormatOptions } from 'luxon';
import { DateTime } from 'luxon';

import { APP_I18N_OPTIONS } from '../../constants/i18n';
import type { TDocumentAuditLog } from '../../types/document-audit-logs';

/**
 * Languages for which the signing certificate and the audit log use local conventions:
 * day.month.year, 24-hour time, the document's time zone (with its name and UTC offset)
 * and translated event names. All other languages keep the original output unchanged.
 */
const LOCALISED_PDF_LANGUAGES = new Set(['de']);

export const usesLocalisedPdfDates = (i18n: I18n) => LOCALISED_PDF_LANGUAGES.has(i18n.locale);

const AUDIT_LOG_DATE_FORMAT: DateTimeFormatOptions = {
  ...DateTime.DATETIME_SHORT,
  hourCycle: 'h12',
};

const toDocumentZone = (date: Date, timezone?: string | null) => {
  const zoned = DateTime.fromJSDate(date).setZone(timezone || 'Etc/UTC');

  return zoned.isValid ? zoned : DateTime.fromJSDate(date).setZone('Etc/UTC');
};

/**
 * German format, e.g. "14.12.2026, 15:47:03 Uhr (MEZ, UTC+1)".
 */
const formatGerman = (date: Date, timezone?: string | null) => {
  const zoned = toDocumentZone(date, timezone).setLocale('de');

  const offset = zoned.offset === 0 ? 'UTC' : `UTC${zoned.toFormat('Z')}`;
  const zoneName = zoned.toFormat('ZZZZ');
  const zoneLabel = zoneName === offset || zoneName === 'UTC' ? offset : `${zoneName}, ${offset}`;

  return `${zoned.toFormat('dd.MM.yyyy, HH:mm:ss')} Uhr (${zoneLabel})`;
};

/**
 * Date and time for the signing certificate and the audit log overview.
 */
export const formatPdfDateTime = (date: Date, i18n: I18n, timezone?: string | null) => {
  if (usesLocalisedPdfDates(i18n)) {
    return formatGerman(date, timezone);
  }

  return DateTime.fromJSDate(date).setLocale(APP_I18N_OPTIONS.defaultLocale).toFormat('yyyy-MM-dd hh:mm:ss a (ZZZZ)');
};

/**
 * Date and time for a single audit log entry.
 */
export const formatAuditLogEntryDateTime = (date: Date, i18n: I18n, timezone?: string | null) => {
  if (usesLocalisedPdfDates(i18n)) {
    return formatGerman(date, timezone);
  }

  return DateTime.fromJSDate(date).setLocale(APP_I18N_OPTIONS.defaultLocale).toLocaleString(AUDIT_LOG_DATE_FORMAT);
};

const AUDIT_LOG_TYPE_LABELS: Record<TDocumentAuditLog['type'], MessageDescriptor> = {
  EMAIL_SENT: msg`Email sent`,
  CONTENT_CREATED: msg`Content created`,
  CONTENT_DELETED: msg`Content deleted`,
  CONTENT_UPDATED: msg`Content updated`,
  FIELD_CREATED: msg`Field created`,
  FIELD_DELETED: msg`Field deleted`,
  FIELD_UPDATED: msg`Field updated`,
  RECIPIENT_CREATED: msg`Recipient created`,
  RECIPIENT_DELETED: msg`Recipient deleted`,
  RECIPIENT_UPDATED: msg`Recipient updated`,
  ENVELOPE_ITEM_CREATED: msg`Document item created`,
  ENVELOPE_ITEM_DELETED: msg`Document item deleted`,
  ENVELOPE_ITEM_UPDATED: msg`Document item updated`,
  ENVELOPE_ITEM_PDF_REPLACED: msg`Document item PDF replaced`,
  DOCUMENT_COMPLETED: msg`Document completed`,
  DOCUMENT_CREATED: msg`Document created`,
  DOCUMENT_DELETED: msg`Document deleted`,
  DOCUMENT_CANCELLED: msg`Document cancelled`,
  DOCUMENT_FIELDS_AUTO_INSERTED: msg`Fields filled in automatically`,
  DOCUMENT_FIELD_INSERTED: msg`Field filled in`,
  DOCUMENT_FIELD_UNINSERTED: msg`Field cleared`,
  DOCUMENT_FIELD_PREFILLED: msg`Field prefilled`,
  DOCUMENT_VISIBILITY_UPDATED: msg`Document visibility updated`,
  DOCUMENT_GLOBAL_AUTH_ACCESS_UPDATED: msg`Access authentication updated`,
  DOCUMENT_GLOBAL_AUTH_ACTION_UPDATED: msg`Signing authentication updated`,
  DOCUMENT_META_UPDATED: msg`Document settings updated`,
  DOCUMENT_OPENED: msg`Document opened`,
  DOCUMENT_VIEWED: msg`Document viewed`,
  DOCUMENT_RECIPIENT_REJECTED: msg`Recipient rejected the document`,
  DOCUMENT_RECIPIENT_COMPLETED: msg`Recipient completed the document`,
  DOCUMENT_RECIPIENT_EXPIRED: msg`Recipient's signing period expired`,
  DOCUMENT_SENT: msg`Document sent`,
  DOCUMENT_TITLE_UPDATED: msg`Document title updated`,
  DOCUMENT_EXTERNAL_ID_UPDATED: msg`Document external ID updated`,
  DOCUMENT_MOVED_TO_TEAM: msg`Document moved to team`,
  DOCUMENT_DELEGATED_OWNER_CREATED: msg`Delegated document owner added`,
  DOCUMENT_RECIPIENT_CSC_AUTHENTICATED: msg`Cloud signature: recipient authenticated`,
  DOCUMENT_RECIPIENT_CSC_AUTHENTICATION_FAILED: msg`Cloud signature: authentication failed`,
  DOCUMENT_RECIPIENT_CSC_SIGN_REQUESTED: msg`Cloud signature: signature requested`,
  DOCUMENT_RECIPIENT_CSC_AUTHORIZED: msg`Cloud signature: signature authorised`,
  DOCUMENT_RECIPIENT_CSC_SIGNED: msg`Cloud signature: document signed`,
  DOCUMENT_ACCESS_AUTH_2FA_REQUESTED: msg`Two-factor code requested`,
  DOCUMENT_ACCESS_AUTH_2FA_VALIDATED: msg`Two-factor code confirmed`,
  DOCUMENT_ACCESS_AUTH_2FA_FAILED: msg`Two-factor code rejected`,
};

/**
 * Event name of an audit log entry. Localised languages get a translated name; all others keep the
 * technical name with spaces (e.g. "DOCUMENT COMPLETED"), as before.
 */
export const formatAuditLogTypeLabel = (i18n: I18n, type: TDocumentAuditLog['type']) => {
  const label = AUDIT_LOG_TYPE_LABELS[type];

  if (usesLocalisedPdfDates(i18n) && label) {
    return i18n._(label).toUpperCase();
  }

  return type.replace(/_/g, ' ');
};
