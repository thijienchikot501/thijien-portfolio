# Documents folder

Place your CV PDF here as:

    Thijien_Chikot_CV.pdf

Then set `siteConfig.cv.available = true` in `src/data/site.js`.

Both steps are required:
- If `available` is true but the PDF is missing → download 404s.
- If the PDF is present but `available` is false → button stays disabled.

The site serves this folder at `/documents/`, so the file is reachable at
`/documents/Thijien_Chikot_CV.pdf` once it's in place.