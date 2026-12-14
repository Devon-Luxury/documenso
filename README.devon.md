# Documenso – Devon build

**Deutsch** · [English](#english)

Dies ist eine leicht veränderte Fassung von [Documenso](https://github.com/documenso/documenso) (Community Edition,
AGPL-3.0), Grundlage Version v2.22.0.

**Was anders ist** (vollständig in [DEVON-CHANGES.md](DEVON-CHANGES.md)):

- Deutsche Texte durchgehend in der Sie-Form; fehlende deutsche Texte auf den Unterschriftsseiten ergänzt.
- Eingebettete Unterschrift: auf Wunsch ohne Rückfrage-Fenster, stattdessen ein kurzer Satz und/oder ein Kästchen zum
  Ankreuzen über dem Knopf (drei neue, freiwillige Optionen; ohne sie verhält sich alles wie bei Documenso). Das angekreuzte
  Kästchen steht im Prüfprotokoll. In der Einbettung entfällt der Link auf die Seite zur elektronischen Unterschrift.
- Zusatzseiten (Zertifikat, Prüfprotokoll) bei deutschen Dokumenten mit deutschem Datum, 24-Stunden-Zeit, Zeitzone des
  Dokuments und deutschen Ereignisnamen. Andere Sprachen bleiben unverändert.
- Die zeitgesteuerten Abläufe von Documenso sind in dieser Fassung entfernt.

**Lizenz:** GNU Affero General Public License v3.0 ([LICENSE](LICENSE)), wie Documenso. Den Ordner `packages/ee` (eigene Lizenz)
haben wir nicht verändert und nutzen ihn nicht. „Documenso“ ist eine Marke der Documenso, Inc.; diese Fassung ist kein
Angebot von Documenso.

**Quelltext:** dieses Projekt. Das Abbild liegt unter `ghcr.io/devon-luxury/documenso`; jedes Abbild trägt den Commit, aus dem
es gebaut wurde (`org.opencontainers.image.revision`).

**Bauen:** wie bei Documenso (`docker/Dockerfile`); bei uns von Hand über GitHub Actions (`.github/workflows/devon-image.yml`).

**Kontakt:** contact@devon-luxury.com

---

## English

This is a lightly modified build of [Documenso](https://github.com/documenso/documenso) (Community Edition, AGPL-3.0), based on
v2.22.0.

**What is different** (full list in [DEVON-CHANGES.md](DEVON-CHANGES.md)):

- German texts use the formal "Sie" throughout; missing German texts on the signing pages added.
- Embedded signing: optionally without the confirmation dialog, with a short sentence and/or a consent checkbox above the
  button instead (three new, optional embed options; without them everything behaves like upstream). The ticked checkbox is
  recorded in the audit log. In embeds, the link to the signature disclosure page is left out.
- Certificate and audit log pages of German documents use German dates, 24-hour time, the document's time zone and German
  event names. Other languages are unchanged.
- Documenso's scheduled workflows are removed in this build.

**Licence:** GNU Affero General Public License v3.0 ([LICENSE](LICENSE)), like Documenso. We have not changed and do not use
`packages/ee` (separate licence). "Documenso" is a trademark of Documenso, Inc.; this build is not offered by Documenso.

**Source:** this repository. Images are published at `ghcr.io/devon-luxury/documenso`; each image records the commit it was
built from (`org.opencontainers.image.revision`).

**Building:** as upstream (`docker/Dockerfile`); for us by hand via GitHub Actions (`.github/workflows/devon-image.yml`).

**Contact:** contact@devon-luxury.com
