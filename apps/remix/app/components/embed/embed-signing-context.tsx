// Modified by Devon Luxury on 2026-12-14 (see DEVON-CHANGES.md). Licensed under AGPL-3.0 like the rest of this file.
import { createContext, useContext, useState } from 'react';

export type EmbedSigningContextValue = {
  isEmbed: true;
  allowDocumentRejection: boolean;
  allowDownloadPDF: boolean;
  isNameLocked: boolean;
  isEmailLocked: boolean;
  hidePoweredBy: boolean;
  skipCompletionDialog: boolean;
  completionNotice?: string;
  /** Consent text shown as a checkbox when completing inline (see `completionConsent` in the embed options). */
  completionConsent?: string;
  /** Whether the signer ticked the consent checkbox. */
  completionConsentGiven: boolean;
  setCompletionConsentGiven: (given: boolean) => void;
  /** Whether the "Sign" button completes inline right now (no dialog). Set by the complete dialog. */
  isCompletingInline: boolean;
  setIsCompletingInline: (inline: boolean) => void;
  onDocumentCompleted: (data: { token: string; documentId: number; envelopeId: string; recipientId: number }) => void;
  onDocumentError: () => void;
  onDocumentRejected: (data: {
    token: string;
    documentId: number;
    envelopeId: string;
    recipientId: number;
    reason?: string;
  }) => void;
  onDocumentReady: () => void;
  onFieldSigned: (data: { fieldId?: number; value?: string; isBase64?: boolean }) => void;
  onFieldUnsigned: (data: { fieldId?: number }) => void;
  onSignatureChanged: (signature: string | null) => void;
};

const EmbedSigningContext = createContext<EmbedSigningContextValue | null>(null);

export const useEmbedSigningContext = () => {
  return useContext(EmbedSigningContext);
};

export const useRequiredEmbedSigningContext = () => {
  const context = useEmbedSigningContext();

  if (!context) {
    throw new Error('useRequiredEmbedSigningContext must be used within EmbedSigningProvider');
  }

  return context;
};

export type EmbedSigningProviderProps = {
  allowDocumentRejection?: boolean;
  allowDownloadPDF?: boolean;
  isNameLocked?: boolean;
  isEmailLocked?: boolean;
  hidePoweredBy?: boolean;
  skipCompletionDialog?: boolean;
  completionNotice?: string;
  completionConsent?: string;
  onDocumentCompleted: (data: { token: string; documentId: number; envelopeId: string; recipientId: number }) => void;
  onDocumentError: () => void;
  onDocumentRejected: (data: {
    token: string;
    documentId: number;
    envelopeId: string;
    recipientId: number;
    reason?: string;
  }) => void;
  onDocumentReady: () => void;
  onFieldSigned: (data: { fieldId?: number; value?: string; isBase64?: boolean }) => void;
  onFieldUnsigned: (data: { fieldId?: number }) => void;
  onSignatureChanged: (signature: string | null) => void;
  children: React.ReactNode;
};

export const EmbedSigningProvider = ({
  allowDocumentRejection = false,
  allowDownloadPDF = true,
  isNameLocked = false,
  isEmailLocked = true,
  hidePoweredBy = false,
  skipCompletionDialog = false,
  completionNotice,
  completionConsent,
  onDocumentCompleted,
  onDocumentError,
  onDocumentRejected,
  onDocumentReady,
  onFieldSigned,
  onFieldUnsigned,
  onSignatureChanged,
  children,
}: EmbedSigningProviderProps) => {
  const [completionConsentGiven, setCompletionConsentGiven] = useState(false);
  const [isCompletingInline, setIsCompletingInline] = useState(false);

  return (
    <EmbedSigningContext.Provider
      value={{
        isEmbed: true,
        allowDocumentRejection,
        allowDownloadPDF,
        isNameLocked,
        isEmailLocked,
        hidePoweredBy,
        skipCompletionDialog,
        completionNotice,
        completionConsent: skipCompletionDialog ? completionConsent : undefined,
        completionConsentGiven,
        setCompletionConsentGiven,
        isCompletingInline,
        setIsCompletingInline,
        onDocumentCompleted,
        onDocumentError,
        onDocumentRejected,
        onDocumentReady,
        onFieldSigned,
        onFieldUnsigned,
        onSignatureChanged,
      }}
    >
      {children}
    </EmbedSigningContext.Provider>
  );
};
