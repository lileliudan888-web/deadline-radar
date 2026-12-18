# DeadlineRadar

Paste a hackathon page. Get a go / no-go card before you waste a weekend.

DeadlineRadar extracts the five things that decide whether a competition is
worth entering — deadline (converted to your timezone), cash prize,
eligibility, fees, and submission format — and flags anything the page does
not state, instead of guessing.

## Why

Builders lose weekends to three avoidable mistakes: misreading a deadline
across timezones, finishing a project that only pays in credits or kudos, and
discovering late that their country is not eligible. DeadlineRadar checks
those first, from the page text itself.

## How it works

1. Paste the competition page text (or drop in a sample).
2. A local parser pulls dates, prize amounts, eligibility and fee signals.
3. Optional: add your own model API key for a structured extraction pass.
4. The card shows each field as confirmed, missing, or unclear. Missing
   fields are highlighted as "verify before you build".

## Run it

Open `index.html` in a browser. No build step, no dependencies.

## Built during Fireworks Ultra-fast Buildathon

This is a new project started during the build week (Dec 14–20, 2026),
developed with a coding agent routed through Fireworks Nexus. The demo video
shows a real run and a specific way Nexus contributed to the build.

## License

MIT
