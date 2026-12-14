// Added by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0.
import { cn } from '@documenso/ui/lib/utils';

import { useEmbedSigningContext } from '~/components/embed/embed-signing-context';

import { DocumentSigningDisclosure } from './document-signing-disclosure';

export type DocumentSigningCompletionNoticeProps = {
  className?: string;
};

/**
 * Shown in embeds that complete without the confirmation dialog (`skipCompletionDialog`).
 *
 * Renders the embedder's optional notice and the signature disclosure that the dialog would otherwise show,
 * so the signer reads both before pressing "Sign". Renders nothing outside of such embeds.
 */
export const DocumentSigningCompletionNotice = ({ className }: DocumentSigningCompletionNoticeProps) => {
  const embedSigningContext = useEmbedSigningContext();

  if (!embedSigningContext?.skipCompletionDialog) {
    return null;
  }

  return (
    <div
      className={cn('embed--CompletionNotice space-y-2', className)}
      data-testid="document-signing-completion-notice"
    >
      {embedSigningContext.completionNotice && (
        <p className="font-medium text-foreground text-sm">{embedSigningContext.completionNotice}</p>
      )}

      <DocumentSigningDisclosure />
    </div>
  );
};
