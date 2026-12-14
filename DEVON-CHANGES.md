# Devon changes to Documenso v2.22.0

Base: Documenso v2.22.0, commit `d32d049165db230820465b4f566061ba8fa27012` (https://github.com/documenso/documenso).
Changes made by Devon Luxury since 2026-12-14. Only the AGPL-3.0 part of Documenso is changed; nothing in `packages/ee` is
touched or switched on. Every changed file says so in its first lines; the full history is in this repository's commits.

| Area | Files | What changes |
|---|---|---|
| Embed: inline completion | `packages/lib/types/embed-document-sign-schema.ts`, `apps/remix/app/components/embed/embed-signing-context.tsx`, `apps/remix/app/components/embed/embed-document-signing-page-v2.tsx`, `apps/remix/app/components/general/document-signing/document-signing-complete-dialog.tsx`, `…/document-signing-completion-notice.tsx` (new), `…/document-signing-page-view-v2.tsx`, `…/document-signing-mobile-widget.tsx`, `apps/docs/content/docs/developers/embedding/iframe.mdx` | Two new, optional embed options: `skipCompletionDialog` (complete without the "Are you sure?" dialog; falls back to the dialog whenever 2FA, choosing the next signer, missing name/e-mail or a qualified signature is needed) and `completionNotice` (a short sentence shown above the button, next to the signature disclosure). Default off: without the options nothing changes. |
| Certificate and audit log pages | `packages/lib/server-only/pdf/format-pdf-date-time.ts` (new, with test), `render-certificate.ts`, `render-audit-logs.ts`, `generate-certificate-pdf.ts` | For documents in German: dates `dd.MM.yyyy`, 24-hour time, in the document's time zone with its name and UTC offset, translated event names. All other languages: output unchanged. |
| German texts | `packages/lib/translations/de/web.po` | Formal address ("Sie") instead of "du" throughout; missing German texts on the signing pages added; German names for audit log events. |
| Build | `.github/workflows/devon-image.yml` (new) | Builds the image and stores it at `ghcr.io/devon-luxury/documenso`, by hand only. |
| Documents | `README.devon.md`, `DEVON-CHANGES.md` (new) | This list, how to build, licence. |
