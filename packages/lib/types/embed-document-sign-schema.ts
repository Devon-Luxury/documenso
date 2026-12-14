// Modified by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0 like the rest of this file.
import { z } from 'zod';

import { zEmail } from '../utils/zod';
import { ZBaseEmbedDataSchema } from './embed-base-schemas';

export const ZSignDocumentEmbedDataSchema = ZBaseEmbedDataSchema.extend({
  email: z
    .union([z.literal(''), zEmail()])
    .optional()
    .transform((value) => value || undefined),
  lockEmail: z.boolean().optional().default(false),
  name: z
    .string()
    .optional()
    .transform((value) => value || undefined),
  lockName: z.boolean().optional().default(false),
  allowDocumentRejection: z.boolean().optional(),
  allowDownloadPDF: z.boolean().optional().default(true),
  showOtherRecipientsCompletedFields: z.boolean().optional(),
  /**
   * Complete the signing directly from the "Sign" button instead of opening the confirmation dialog.
   *
   * Only applies when no further input is needed at completion time (no 2FA, no next signer to dictate,
   * no missing name or email, no cloud signature step). Otherwise the dialog is still shown.
   */
  skipCompletionDialog: z.boolean().optional().default(false),
  /**
   * Optional plain-text notice shown above the signature disclosure when `skipCompletionDialog` is set,
   * e.g. a sentence that tells the signer what completing the document means.
   */
  completionNotice: z
    .string()
    .max(500)
    .optional()
    .transform((value) => value?.trim() || undefined),
});
