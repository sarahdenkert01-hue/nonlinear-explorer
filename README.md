# Nonlinear Experience Engine

**An interactive self-understanding experience prototype for behavioral health and cognitive accessibility.**

This project explores how clinician-designed reflective experiences can be structured as guided interactions instead of static questionnaires. Its approach is to collect user responses, organize evidence into themes, and present interpretable feedback without attempting to deliver a diagnosis.

## Design and implementation

- Guided conversation and option-based interaction flows.
- Theme/evidence modeling and strength labels.
- Connections between responses and emerging themes.
- Reusable interface components and product specifications for additional experiences.

The current implementation is concentrated in `apps/explorer`, including the atlas/theme engine and the M001 guided exploration. The broader product architecture describes reusable Moments, Atoms, and Artifacts as an intended design direction.

## Technical stack

React · TypeScript · Vite · structured theme and evidence logic.

## Quality and clinical safety

Design priorities include interpretable feedback, respectful language, cognitive accessibility, and uncertainty. The current repository is a prototype; it does not establish diagnostic validity, clinical efficacy, or an independently validated AI model. Evaluation opportunities include response-to-theme traceability, consistency across user paths, and checking for unsupported conclusions.

## Run locally

```sh
cd apps/explorer
npm install
npm run dev
```

Available checks: `npm run lint` and `npm run build` from `apps/explorer`. See the [application README](apps/explorer/README.md) and [`docs/`](docs/) for product specifications.

Use fictional or non-identifying content in demonstrations. This resource is for reflection and product exploration, not diagnosis or treatment.

**Role:** clinician/product owner, interaction and clinical content design, AI-assisted development and iterative review.
