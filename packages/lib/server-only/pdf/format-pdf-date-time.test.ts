// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import fs from 'node:fs';
import path from 'node:path';

import { setupI18n } from '@lingui/core';
import { describe, expect, it } from 'vitest';

import { formatAuditLogEntryDateTime, formatAuditLogTypeLabel, formatPdfDateTime } from './format-pdf-date-time';

const i18nFor = (locale: string) => {
  const i18n = setupI18n();
  i18n.loadAndActivate({ locale, messages: {} });

  return i18n;
};

// 14 Dec 2026, 14:47:03 UTC = 15:47:03 in Berlin (CET, UTC+1); 14 Jun 2026, 12:00 UTC = 14:00 in Berlin (CEST, UTC+2)
const winter = new Date('2026-12-14T14:47:03Z');
const summer = new Date('2026-06-14T12:00:00Z');

describe('formatPdfDateTime', () => {
  it('uses day.month.year, 24-hour time and the document time zone for German', () => {
    const de = i18nFor('de');

    expect(formatPdfDateTime(winter, de, 'Europe/Berlin')).toBe('14.12.2026, 15:47:03 Uhr (MEZ, UTC+1)');
    expect(formatPdfDateTime(summer, de, 'Europe/Berlin')).toBe('14.06.2026, 14:00:00 Uhr (MESZ, UTC+2)');
    expect(formatAuditLogEntryDateTime(winter, de, 'Europe/Berlin')).toBe('14.12.2026, 15:47:03 Uhr (MEZ, UTC+1)');
  });

  it('falls back to UTC without or with an invalid time zone', () => {
    const de = i18nFor('de');

    expect(formatPdfDateTime(winter, de, null)).toBe('14.12.2026, 14:47:03 Uhr (UTC)');
    expect(formatPdfDateTime(winter, de, 'Not/AZone')).toBe('14.12.2026, 14:47:03 Uhr (UTC)');
  });

  it('keeps the original output for other languages', () => {
    const en = i18nFor('en');
    const fr = i18nFor('fr');

    expect(formatPdfDateTime(winter, en, 'Europe/Berlin')).toMatch(/^2026-12-14 \d{2}:47:03 (AM|PM) \(.+\)$/);
    expect(formatPdfDateTime(winter, fr, 'Europe/Berlin')).toMatch(/^2026-12-14 \d{2}:47:03 (AM|PM) \(.+\)$/);
    expect(formatAuditLogEntryDateTime(winter, en, 'Europe/Berlin')).toMatch(/^12\/14\/2026, \d{1,2}:47 (AM|PM)$/);
  });
});

describe('formatAuditLogTypeLabel', () => {
  it('translates event names for German and keeps the technical name otherwise', () => {
    const de = setupI18n();
    de.loadAndActivate({ locale: 'de', messages: {} });

    // Without loaded messages Lingui returns the source text; the label is then upper-cased like before.
    expect(formatAuditLogTypeLabel(de, 'DOCUMENT_COMPLETED')).toBe('DOCUMENT COMPLETED');
    expect(formatAuditLogTypeLabel(i18nFor('en'), 'DOCUMENT_RECIPIENT_COMPLETED')).toBe('DOCUMENT RECIPIENT COMPLETED');
  });
});

// Runs once the catalogs are compiled (`npm run translate:compile`), as in the build.
const compiledGerman = path.join(__dirname, '../../translations/de/web.mjs');

describe.skipIf(!fs.existsSync(compiledGerman))('formatAuditLogTypeLabel with the compiled German catalog', () => {
  it('shows German event names', async () => {
    const { messages } = (await import(compiledGerman)) as { messages: Record<string, unknown> };
    const de = setupI18n();
    de.loadAndActivate({ locale: 'de', messages: messages as never });

    expect(formatAuditLogTypeLabel(de, 'DOCUMENT_COMPLETED')).toBe('DOKUMENT ABGESCHLOSSEN');
    expect(formatAuditLogTypeLabel(de, 'DOCUMENT_RECIPIENT_COMPLETED')).toBe(
      'EMPFÄNGER HAT DAS DOKUMENT ABGESCHLOSSEN',
    );
    expect(formatAuditLogTypeLabel(de, 'DOCUMENT_SENT')).toBe('DOKUMENT GESENDET');
  });
});
