// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import fs from 'node:fs';
import path from 'node:path';

import { setupI18n } from '@lingui/core';
import { describe, expect, it } from 'vitest';

import type { TDocumentAuditLog } from '../../types/document-audit-logs';
import { ZDocumentAuditLogSchema } from '../../types/document-audit-logs';
import { formatCompletionConsent } from './format-completion-consent';

const i18nFor = (locale: string, messages: Record<string, unknown> = {}) => {
  const i18n = setupI18n();
  i18n.loadAndActivate({ locale, messages: messages as never });

  return i18n;
};

const completedLog = (data: Record<string, unknown>) =>
  ZDocumentAuditLogSchema.parse({
    id: 'log_1',
    createdAt: new Date('2026-12-14T14:47:03Z'),
    envelopeId: 'envelope_1',
    name: 'Test Signer',
    email: 'signer@example.com',
    userId: null,
    userAgent: null,
    ipAddress: null,
    type: 'DOCUMENT_RECIPIENT_COMPLETED',
    data: {
      recipientEmail: 'signer@example.com',
      recipientName: 'Test Signer',
      recipientId: 1,
      recipientRole: 'SIGNER',
      actionAuth: [],
      ...data,
    },
  }) as TDocumentAuditLog;

describe('completionConsent in the audit log', () => {
  it('keeps the consent text when parsing the completion event', () => {
    const log = completedLog({ completionConsent: 'I have read the agreement.' });

    expect(log.type === 'DOCUMENT_RECIPIENT_COMPLETED' && log.data.completionConsent).toBe(
      'I have read the agreement.',
    );
  });

  it('still parses entries without it (older entries, no checkbox)', () => {
    const log = completedLog({});

    expect(log.type === 'DOCUMENT_RECIPIENT_COMPLETED' && log.data.completionConsent).toBeUndefined();
    expect(formatCompletionConsent(i18nFor('en'), log)).toBeNull();
  });

  it('formats a label and the quoted text for the audit log pages', () => {
    const log = completedLog({ completionConsent: '  I have read the agreement.  ' });

    expect(formatCompletionConsent(i18nFor('en'), log)).toEqual({
      label: 'CONFIRMATION',
      text: 'Checkbox ticked before signing: "I have read the agreement."',
    });
  });
});

// Runs once the catalogs are compiled (`npm run translate:compile`), as in the build.
const compiledGerman = path.join(__dirname, '../../translations/de/web.mjs');

describe.skipIf(!fs.existsSync(compiledGerman))('completionConsent with the compiled German catalog', () => {
  it('shows the German event text', async () => {
    const { messages } = (await import(compiledGerman)) as { messages: Record<string, unknown> };
    const log = completedLog({ completionConsent: 'Ich habe den Vertrag gelesen.' });

    expect(formatCompletionConsent(i18nFor('de', messages), log)).toEqual({
      label: 'BESTÄTIGUNG',
      text: 'Vor dem Unterschreiben angekreuzt: „Ich habe den Vertrag gelesen.“',
    });
  });
});
