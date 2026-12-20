<img src="icon-180.png" alt="" width="72">

# Kitchen Why

**A field guide for the curious cook.** Understand why the last batch behaved differently, then change one thing in the next one.

[Open the app](https://mrmguy7-max.github.io/kitchen-why/) · [Dinner roll diagnostics](https://mrmguy7-max.github.io/kitchen-why/#case/rolls) · [White sauce lab](https://mrmguy7-max.github.io/kitchen-why/#tool/roux) · [Rescue a dish](https://mrmguy7-max.github.io/kitchen-why/#tool/fix)

## A good first experiment

In the white sauce lab, choose Medium. Keep the flour at 4 tablespoons and move the liquid from 2 cups to 3. See what that extra cup of stock does to the ratio. Then watch the starch swell in the 16-second animation, cook the recipe and compare two spoonfuls at the same temperature.

## At the counter

- **Learn:** 25 lessons, each with an experiment and a knowledge check. Open All cases for 12 dish-specific investigations.
- **Recipes:** 12 dairy-free recipes with ingredient checklists, explanations and alternatives. Check product labels and cross-contact for dietary needs.
- **Watch:** seven original captioned animations with text steps, plus optional online chef demonstrations.
- **Swaps:** 27 ingredient alternatives organized by the job they do. Each explains the starting point, mechanism and limitation.
- **Tools:** eight interactive references and calculators, including 20 symptom-based rescue paths. Play seven Plan B scenarios when a tool or ingredient is missing.
- **Notes:** revisit marked lessons, record experiments and review missed questions.

## Install and study offline

1. Open the app in Chrome on Android or Safari on iPhone. Use the browser rather than an in-app preview.
2. Choose **Add to Home Screen**, then **Install** or **Open as Web App** if offered.
3. Launch the icon while online and wait for **Offline ready**. Lessons, recipes, tools and all seven animations are included in the offline pack. Online references require a connection.
4. Use the top status indicator to check for an update. If a new release is waiting, close all app tabs and reopen. No uninstall is needed.

The journal is stored in the current browser, not synced to an account. **Settings → Export backup** saves a copy including ingredient checks. Restoring a backup asks before replacing the current journal. Export before clearing browser storage or moving devices.

This is a static app. There are no accounts, analytics, remote font requests or third-party video embeds. External sources open on request. The lessons and recipes use original wording and link to relevant technical references. Recipe variants are teaching formulas, not claims that an outside kitchen tested these exact combinations.

## Maintainers

Serve this directory from localhost or HTTPS. All runtime paths are relative to the app directory; the service worker and its caches are scoped to this app. For a local preview, run **python -m http.server 8000 --bind 127.0.0.1** and open **http://localhost:8000/**.

After changing app files, run **python refresh.py** with Python 3 from this directory and commit the regenerated **sw.js** with the release. The generator fingerprints the runtime files and prepares their integrity list for offline repair. Keep existing lesson and recipe IDs stable to preserve journal entries. Changes to the service worker logic belong in the generator template.

Main publishes through a pull request after GitHub Actions passes **Release hygiene**. No approving review is required by this rule. To roll back, revert the release in a new pull request and let the same check run; do not force-push main.

Type: Fraunces and DM Sans, distributed here with their SIL Open Font License notices. Drawings and silent technique animations were created for Kitchen Why.

