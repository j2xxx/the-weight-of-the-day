# The Weight of the Day

[![make.fun](https://make.fun/badge/news-image-20261207.svg)](https://make.fun/c/news-image-20261207)
[![rank](https://make.fun/badge/news-image-20261207/j2xxx/the-weight-of-the-day/rank.svg)](https://make.fun/c/news-image-20261207)
[![reward](https://make.fun/badge/news-image-20261207/j2xxx/the-weight-of-the-day/reward.svg)](https://make.fun/c/news-image-20261207)

One image summing up the world's news of **Monday 7 December 2026**, entered in
[make.fun's news-image contest for that day](https://make.fun/c/news-image-20261207).

A newspaper seller stands with his head bowed over the day's paper. His shadow
does not fall behind him the way shadows should — it splits into the three
threads that carried the day:

- **War over the Gulf** — drones circling a smoking tower, after Houthi drones
  struck Riyadh's Faisaliah Tower and Washington talked of restarting
  large-scale strikes on Iran.
- **A government changes hands** — a parliament dome and a ballot box, as
  Gadi Eisenkot formed an emergency government in Israel, with a confidence
  vote that could end a 19-year era.
- **A hand reaching for a rock** — a spacecraft closing on an asteroid, as
  China's Tianwen-2 collected its sample from Kamo'oalewa.

Ink black and one signal red on bone paper, in the manner of a newspaper
editorial illustration. The dateline sits top-left, the way it would on the
front page he is holding. One man, one day, and the weight of both.

## Running it

`main.ts` (Node 22, standard library only) copies the `entry.png` beside it to
`/output/entry.png`. Locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is 1024×1024 and under the gate's 1 MiB cap. No network, no
randomness: every run writes the same bytes.

## License

MIT — see [LICENSE](LICENSE).
