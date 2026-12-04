// "Lampu Terakhir di Gang Buntu" — cerita pendek untuk animasi AI.
// Adegan: (1) magrib, Pak Darno memanjat tangga kayu dengan lampu minyak;
// (2) korek api menyala di tangan gemetar; (3) hujan deras, lampu pecah;
// (4) pagi hari, belasan lampu minyak baru tergantung di tiang, tiap lampu
//     bertuliskan nama seorang anak gang itu; (5) secarik kertas basah berisi
//     ucapan terima kasih; (6) Pak Darno tersenyum dari beranda — untuk
//     pertama kalinya, ia tidak memanjat tangga. Terang kini dijaga bersama.
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Pak Darno, 73 tahun, setiap magrib memanjat tangga kayu di ujung gang buntu. Lampu jalan di sana sudah mati sepuluh tahun — kabelnya putus, tiangnya miring, tak ada yang peduli. Tapi Darno membawa lampu minyak, mengikatnya di tiang, menyalakannya dengan korek yang tangannya gemetar. "Biar anak-anak pulang ngaji nggak takut gelap," katanya. Suatu malam hujan deras, tangga licin, lampu pecah di tangannya. Pagi harinya, tetangga menemukan tiang itu: belasan lampu minyak baru tergantung di sana, masing-masing bertuliskan nama anak gang itu. Di bawahnya, secarik kertas basah: "Terima kasih, Pak Darno. Giliran kami yang menjaga terang." Pak Darno tersenyum dari beranda, untuk pertama kalinya, tidak memanjat tangga.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
