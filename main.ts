import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Hey,

I know that sick, quiet feeling after your first crypto mistake. You keep refreshing the price, doing the math again, hoping it changes, and you do not want to tell anyone because saying it aloud makes you feel foolish, not just out of money.

I have sat there too, staring at a red screen at 2 a.m. It taught me one thing: never make the next move while your hands are still shaking. Panic wants it fixed right now, and that is how one mistake becomes two.

Close the app tonight. Eat, sleep, and look again tomorrow with a clear head. You do not have to win it back tonight to prove anything.

I'm here, whenever you want to talk.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter + "\n");

// Morning fog settled softly over the quiet harbor water.
