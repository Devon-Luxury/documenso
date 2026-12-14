// Modified by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0 like the rest of this file.
import { cn } from '@documenso/ui/lib/utils';

import { Trans } from '@lingui/react/macro';
import type { HTMLAttributes } from 'react';
import { Link } from 'react-router';

import { useEmbedSigningContext } from '~/components/embed/embed-signing-context';

export type DocumentSigningDisclosureProps = HTMLAttributes<HTMLParagraphElement>;

export const DocumentSigningDisclosure = ({ className, ...props }: DocumentSigningDisclosureProps) => {
  // In embeds the link would open this instance's own article page in a new tab, outside the embedding site (and
  // possibly behind its access protection). Embedders explain electronic signing on their own pages instead.
  const isEmbed = Boolean(useEmbedSigningContext());

  return (
    <p className={cn('text-muted-foreground text-xs', className)} {...props}>
      <Trans>
        By proceeding with your electronic signature, you acknowledge and consent that it will be used to sign the given
        document and holds the same legal validity as a handwritten signature. By completing the electronic signing
        process, you affirm your understanding and acceptance of these conditions.
      </Trans>
      {!isEmbed && (
        <span className="mt-2 block">
          <Trans>
            Read the full{' '}
            <Link className="text-documenso-700 underline" to="/articles/signature-disclosure" target="_blank">
              signature disclosure
            </Link>
            .
          </Trans>
        </span>
      )}
    </p>
  );
};
