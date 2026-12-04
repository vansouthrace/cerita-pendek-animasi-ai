# Lampu Terakhir di Gang Buntu

[![make.fun](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/vansouthrace/cerita-pendek-animasi-ai/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/vansouthrace/cerita-pendek-animasi-ai/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

A short story in Indonesian, written to be visualised shot-by-shot as an AI animation. One old man, one broken street lamp, and a whole alley that learns to keep the light. Every scene is concrete — a wooden ladder at dusk, a trembling match, rain shattering glass, a dozen oil lamps at dawn — so an animator can draw it frame by frame without guessing.

## The story

> Pak Darno, 73 tahun, setiap magrib memanjat tangga kayu di ujung gang buntu. Lampu jalan di sana sudah mati sepuluh tahun — kabelnya putus, tiangnya miring, tak ada yang peduli. Tapi Darno membawa lampu minyak, mengikatnya di tiang, menyalakannya dengan korek yang tangannya gemetar. "Biar anak-anak pulang ngaji nggak takut gelap," katanya. Suatu malam hujan deras, tangga licin, lampu pecah di tangannya. Pagi harinya, tetangga menemukan tiang itu: belasan lampu minyak baru tergantung di sana, masing-masing bertuliskan nama anak gang itu. Di bawahnya, secarik kertas basah: "Terima kasih, Pak Darno. Giliran kami yang menjaga terang." Pak Darno tersenyum dari beranda, untuk pertama kalinya, tidak memanjat tangga.

## How it works

`main.ts` writes the story to `/output/entry.txt`. Plain Node.js, no dependencies, no network access. Run it with:

```sh
node main.ts
```

The output is a single UTF-8 text file, 1–1000 characters, ready for the animation pipeline.

## License

MIT — see [LICENSE](LICENSE).
