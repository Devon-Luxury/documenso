// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import type { I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import type { TDocumentAuditLog } from '../../types/document-audit-logs';
import { DOCUMENT_AUDIT_LOG_TYPE } from '../../types/document-audit-logs';

/**
 * Label and text for the consent checkbox ticked before completing in an embed (`completionConsent`), shown as an
 * extra line of the DOCUMENT_RECIPIENT_COMPLETED entry on the audit log pages. `null` for every other entry.
 */
export const formatCompletionConsent = (
  i18n: I18n,
  auditLog: TDocumentAuditLog,
): { label: string; text: string } | null => {
  if (auditLog.type !== DOCUMENT_AUDIT_LOG_TYPE.DOCUMENT_RECIPIENT_COMPLETED) {
    return null;
  }

  const consentText = auditLog.data.completionConsent?.trim();

  if (!consentText) {
    return null;
  }

  return {
    label: i18n._(msg`Confirmation`).toUpperCase(),
    text: i18n._(msg`Checkbox ticked before signing: "${consentText}"`),
  };
};
