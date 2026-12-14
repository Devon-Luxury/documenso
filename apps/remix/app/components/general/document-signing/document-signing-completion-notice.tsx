// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import { cn } from '@documenso/ui/lib/utils';
import { Checkbox } from '@documenso/ui/primitives/checkbox';
import { useId } from 'react';

import { useEmbedSigningContext } from '~/components/embed/embed-signing-context';

import { DocumentSigningDisclosure } from './document-signing-disclosure';

export type DocumentSigningCompletionNoticeProps = {
  className?: string;
};

/**
 * Shown in embeds that complete without the confirmation dialog (`skipCompletionDialog`).
 *
 * Renders the embedder's optional notice, the optional consent checkbox (`completionConsent`) and the signature
 * disclosure that the dialog would otherwise show, so the signer reads them before pressing "Sign". Renders nothing
 * outside of such embeds. The checkbox only appears while the button completes inline; when the dialog is needed
 * (2FA, next signer, missing name or email, cloud signature) the dialog applies as before.
 */
export const DocumentSigningCompletionNotice = ({ className }: DocumentSigningCompletionNoticeProps) => {
  const embedSigningContext = useEmbedSigningContext();
  const consentId = useId();

  if (!embedSigningContext?.skipCompletionDialog) {
    return null;
  }

  const { completionNotice, completionConsent, completionConsentGiven, setCompletionConsentGiven, isCompletingInline } =
    embedSigningContext;

  const showConsent = Boolean(completionConsent) && isCompletingInline;

  return (
    <div
      className={cn('embed--CompletionNotice space-y-2', className)}
      data-testid="document-signing-completion-notice"
    >
      {completionNotice && <p className="font-medium text-foreground text-sm">{completionNotice}</p>}

      {showConsent && (
        <div
          className="embed--CompletionConsent flex items-start gap-x-2"
          data-testid="document-signing-completion-consent"
        >
          <Checkbox
            id={consentId}
            className="mt-0.5 h-5 w-5"
            checked={completionConsentGiven}
            onCheckedChange={(checked) => setCompletionConsentGiven(checked === true)}
          />
          <label htmlFor={consentId} className="cursor-pointer font-medium text-foreground text-sm leading-snug">
            {completionConsent}
          </label>
        </div>
      )}

      <DocumentSigningDisclosure />
    </div>
  );
};
