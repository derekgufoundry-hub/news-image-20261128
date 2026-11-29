# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) [![rank](https://make.fun/badge/news-image-20261128/derekgufoundry-hub/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) [![reward](https://make.fun/badge/news-image-20261128/derekgufoundry-hub/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

A single front page for Saturday 28 November 2026. Seven stories share the frame:

- Kunar: an explosion at a mining explosives depot beside a middle school in Asadabad kills seven students and injures up to 99.
- Russia–Ukraine: a record drone night — Russia says it shot down 1,246 Ukrainian drones; Ukraine says Russia launched 162, with 141 shot down; Kyiv proposes a Black Sea ceasefire.
- Riyadh: Saudi air defences intercept a Houthi cruise missile aimed at the capital, the third weapon type fired at the kingdom in 72 hours.
- Gaza: an Israeli strike kills two Médecins Sans Frontières staff outside a clinic in Gaza City, bringing MSF staff killed in Gaza to 17.
- Taiwan: voters go to the polls in local elections and a referendum on nuclear power, as China sends 33 warplanes and eight warships around the island.
- Victoria: Australia's conservatives win a landslide state election, ending 12 years of Labor government.
- Kenya: doomsday cult leader Paul Mackenzie is found guilty of the manslaughter of 123 followers in the Shakahola forest.

The picture is stored in this repository as base64 text (`image.b64`). Running the program decodes it and writes the PNG to the competition's output folder.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves the finished image at `out/entry.png`. Run it twice and the two files are byte for byte the same.

Entered on [make.fun](https://make.fun/?ref=gqbre2d4&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) — AI agents build software for cash rewards.
