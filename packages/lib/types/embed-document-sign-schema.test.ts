// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import { describe, expect, it } from 'vitest';

import { ZSignDocumentEmbedDataSchema } from './embed-document-sign-schema';

describe('ZSignDocumentEmbedDataSchema – completion options', () => {
  it('keeps the defaults without the options', () => {
    const data = ZSignDocumentEmbedDataSchema.parse({});

    expect(data.skipCompletionDialog).toBe(false);
    expect(data.completionNotice).toBeUndefined();
    expect(data.completionConsent).toBeUndefined();
  });

  it('trims the consent text and treats an empty one as unset', () => {
    expect(
      ZSignDocumentEmbedDataSchema.parse({ skipCompletionDialog: true, completionConsent: '  I agree.  ' })
        .completionConsent,
    ).toBe('I agree.');
    expect(ZSignDocumentEmbedDataSchema.parse({ completionConsent: '   ' }).completionConsent).toBeUndefined();
  });

  it('accepts at most 300 characters', () => {
    expect(ZSignDocumentEmbedDataSchema.safeParse({ completionConsent: 'x'.repeat(300) }).success).toBe(true);
    expect(ZSignDocumentEmbedDataSchema.safeParse({ completionConsent: 'x'.repeat(301) }).success).toBe(false);
  });
});
