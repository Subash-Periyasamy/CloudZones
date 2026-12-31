# CloudZones website

Static Next.js site. Requires Node.js 20.9 or newer.

    npm install
    npm run dev      # preview at http://localhost:3000
    npm run build    # writes the finished site to ./out

## Before publishing

Open `lib/site.ts` and fill in:

1. `contact`: phone, email and office address.
2. `formEndpoint`: a form service URL, so enquiries reach you. Without it, the
   form opens the visitor's email app addressed to `contact.email`.

Course, service and leadership text is in the same file. The remaining home page text is in
`components/home/` (one file per section), and the about page is `app/about/page.tsx`. Photos are in `public/images`.

## Hosting

Upload the contents of `out` to the root of any web host, or import the project
into a Next.js host such as Vercel.
