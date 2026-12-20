const fs = require('fs');

const candidates = [
  "I woke at 3:47 AM with my left elbow blinking neon green after expired DayQuil plus kombucha; the cat now judges me from the ceiling fan.",
  "My right kneecap sang show tunes at 2:15 AM after Tylenol PM with pickle juice, and my shadow refuses to leave the bathroom.",
  "At 4 AM my left eyebrow turned bright purple and recited Shakespeare after generic Benadryl with hot sauce; now it winks at my toaster.",
  "I sneezed at 6:30 AM and my left ear detached, rolled under the fridge, and does push-ups with my expired ibuprofen blister pack.",
  "My left pinky swelled to kiwi size after children's cough syrup with energy drink at midnight, and taps Morse code for 'resign'."
];

// Kriteria juri: lands hardest, spesifik, original (skor 1-5 tiap kriteria)
const scores = [
  [4, 5, 4],
  [3, 5, 4],
  [5, 5, 5],
  [4, 5, 3],
  [3, 4, 4]
];

let bestIdx = 0;
let bestTotal = -1;
for (let i = 0; i < candidates.length; i++) {
  const total = scores[i][0] + scores[i][1] + scores[i][2];
  if (total > bestTotal) {
    bestTotal = total;
    bestIdx = i;
  }
}

// Funny because a purple Shakespeare-reciting eyebrow winking at a toaster is absurdly specific and visual.
let entry = candidates[bestIdx];
if (entry.length > 140) {
  entry = entry.slice(0, 140);
}

let written = false;
try {
  fs.writeFileSync('/output/entry.txt', entry, 'utf8');
  written = true;
} catch (e) {
  // /output tidak tersedia, fallback ke ./entry.txt
}
if (!written) {
  fs.writeFileSync('./entry.txt', entry, 'utf8');
}

console.log('Terpilih:', entry);
console.log('Jumlah karakter:', entry.length);
