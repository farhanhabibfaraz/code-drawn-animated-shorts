# Contributing

Contributions are welcome. This kit is used by people who have never animated anything before, so clarity matters as much as code.

## How to contribute

1. Fork the repo, make a branch, and keep one change per pull request.
2. If you add a scene, a prop, or a drawing function, add it to an episode or a preview so it can be seen.
3. If you change the engine, check that EP01 and EP02 still render cleanly. Run the 5 second test first:
   ```bash
   MAX_SECONDS=5 WORKERS=2 ./make.sh episodes/ep01-dokan-er-line render
   ```
4. Write captions from a real script, and keep the caption zone (y 1380 to 1820) clear.
5. Update the README or the docs when you change behaviour. A feature without docs is not finished.

## Adding an episode

The best contribution is a good episode. Copy `episodes/_template`, follow the workflow in `docs/WORKFLOW.md`, and open a pull request with your episode folder. Include the script, the voiceover timings in `build/chunks.json`, and a short note in the episode README about what the episode is about. Do not include the voiceover file itself unless you own it and want to share it.

## Reporting a problem

Open an issue with: what you ran, the exact command, the error message, your Python and Node versions, and the episode folder if it is relevant. A screenshot of the preview sheet helps more than a description.
