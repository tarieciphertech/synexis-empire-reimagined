# Original asset recovery

The text source and asset metadata have been restored from Lovable project `c4f7d18f-a477-478b-8388-124b580a1c3c`.

## Binary files still required

The Lovable file reader returns binary files as lossy text, so the original bytes cannot be reconstructed from that response. Retrieve these files from the Lovable project export or download them from the Lovable editor, then commit them at the exact paths below.

| Repository path | Original file | Size |
|---|---|---:|
| `public/brand/synexis-emblem.webp` | Synexis emblem | Not exposed |
| `public/favicon.png` | Favicon | Not exposed |
| `src/assets/vitruvian.jpg` | VITRUVIAN project image | 282,527 bytes |
| `src/assets/helios.jpg` | HELIOS OPS project image | 374,627 bytes |
| `src/assets/homebridge.jpg` | HOMEBRIDGE project image | 500,093 bytes |
| `src/assets/why-engineering.jpg` | Engineering feature image | 330,957 bytes |
| `src/assets/why-innovation.jpg` | Innovation feature image | 422,275 bytes |
| `src/assets/why-adaptable.jpg` | Adaptability feature image | 499,754 bytes |
| `src/assets/why-partnership.jpg` | Partnership feature image | 387,028 bytes |

## Original Lovable asset identifiers

- VITRUVIAN: `518f8268-3dea-4f0d-b403-5f6fd018f892`
- HELIOS OPS: `81ef85c7-e104-4b22-8896-d388cf764daa`
- HOMEBRIDGE: `d7ed77c4-29eb-422f-8fd3-cd72d2b653c4`
- Engineering: `5ca375ec-aa47-4f07-b71b-88bf51a3cc09`
- Innovation: `21ec3aac-72a8-445e-bf4e-252c41186c52`
- Adaptability: `e38f9655-e2ae-4ddd-b3a9-3d397e9bfd40`
- Partnership: `da77d98a-3d0d-4f88-833c-d87d1e860d00`

The corresponding `*.jpg.asset.json` metadata files are present under `src/assets`. They retain Lovable-managed URLs and do not contain the image bytes.

**Do not deploy this repository until the nine binary files have been restored and the external build has passed.** The existing Synexis production website and DNS have not been changed.
