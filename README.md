# JFC Enterprise
English and Spanish corporate site with a private introduction form and a public, read-only presentation of the group's markets and locations.

## Team review
The deployed site stores requests in the private DB binding, in the introductions table, for owner review. The form confirms database receipt. Team members review introductions directly in the database using authorized access. There is no email notification or public request listing.

## GitHub deployment
Extract the files to a repository. This release requires a Worker and a D1 database. Static-only hosting serves the pages but cannot process introductions. To deploy independently on Cloudflare, create a D1 database named jfc-introductions, put its ID in wrangler.json, apply migrations with npx wrangler d1 migrations apply jfc-introductions --remote and deploy with npx wrangler deploy. Python 3 is needed for the asset build. For local testing apply the same migrations with --local and start npx wrangler dev. Configure the custom domain on your chosen active deployment.

## Editing
Edit public/index.html and public/es.html together. worker/handler.mjs validates incoming requests and saves them. public/quote.js displays confirmation only after receipt. scripts/build.py embeds the public assets in the deployable worker.
