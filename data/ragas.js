// The traditional hour of each raga, with a ragamala painting of it.
// Hours are Delhi time; schools differ on the exact boundaries.
export const ragaHours = [
  {
    id: "lalit", raga: "Lalit", hindi: "ललित", from: 4, to: 7, label: "Dawn", when: "before sunrise",
    field: "#1d3f52", dark: true, position: "50% 50%",
    alt: "Lalit Ragini: a man with a sword leaves a palace while a woman sleeps, under a dark sky",
    credit: "Lalit Ragini, about 1680 to 1690. The Metropolitan Museum of Art",
  },
  {
    id: "bhairavi", raga: "Bhairavi", hindi: "भैरवी", from: 7, to: 12, label: "Morning", when: "in the morning",
    field: "#ee7a45", dark: false, position: "50% 60%",
    alt: "Bhairavi Ragini: a woman worships at a white shrine while her companions sing beside a lotus pond",
    credit: "Ragini Bhairavi, Jaipur, about 1745 to 1770. Art Institute of Chicago",
  },
  {
    id: "dhanashri", raga: "Dhanashri", hindi: "धनाश्री", from: 12, to: 16, label: "Afternoon", when: "in the afternoon",
    field: "#8dbb9d", dark: false, position: "50% 70%",
    alt: "Dhanashri Ragini: women sit on a terrace above a rider on a white horse",
    credit: "Ragini Dhanashri, Jaipur, about 1745 to 1770. Art Institute of Chicago",
  },
  {
    id: "shri", raga: "Shri", hindi: "श्री", from: 16, to: 19, label: "Sunset", when: "around sunset",
    field: "#bf3516", dark: true, position: "50% 75%",
    alt: "Shri Raga: a seated prince listens to musicians on a flowered carpet at dusk",
    credit: "Shri Raga, mid-17th century. The Metropolitan Museum of Art",
  },
  {
    id: "kedar", raga: "Kedar", hindi: "केदार", from: 19, to: 23, label: "Night", when: "in the first part of the night",
    field: "#f3b92f", dark: false, position: "50% 50%",
    alt: "Kedar Ragini: an ascetic plays the rudra veena under a tree, a crescent moon and stars",
    credit: "Kedar Ragini by Ruknuddin, about 1690 to 1695. The Metropolitan Museum of Art",
  },
  {
    id: "malkos", raga: "Malkauns", hindi: "मालकौंस", from: 23, to: 4, label: "Midnight", when: "after midnight",
    field: "#1c4637", dark: true, position: "45% 50%",
    alt: "Malkos Raga: a nobleman listens to a woman playing a stringed instrument",
    credit: "Malkos Raga, about 1640 to 1650. The Metropolitan Museum of Art",
  },
];

export function currentRagaId(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(date)
  );
  const match = ragaHours.find(({ from, to }) =>
    from < to ? hour >= from && hour < to : hour >= from || hour < to
  );
  return match.id;
}
