// Real recordings, kept in /public/audio with their volumes evened out.
// Sources: Internet Archive items "Faiyaz-Khan" and "lp_padma-bhooshan-bade-ghulam-ali-khan_bade-ghulam-ali-khan"
// (a 1968 LP), and Wikimedia Commons for Raga Shri.
// TODO before launch: confirm first-release dates of the Faiyaz Khan and Bade Ghulam Ali Khan pieces.

// One full recording for each hour in data/ragas.js.
export const ragaRecordings = {
  lalit: { src: "/audio/raga-lalit.mp3", artist: "Ustad Faiyaz Khan", what: "khayal in Raga Lalit" },
  bhairavi: { src: "/audio/raga-bhairavi.mp3", artist: "Ustad Faiyaz Khan", what: "singing in Raga Bhairavi" },
  dhanashri: { src: "/audio/raga-dhanashri.mp3", artist: "Ustad Bade Ghulam Ali Khan", what: "khayal in Raga Bhimpalasi, a close relative of Dhanashri" },
  shri: { src: "/audio/raga-shri.mp3", artist: "Ranjit Makkuni", what: "sitar in Raga Shri, with Mithilesh Jha on tabla" },
  kedar: { src: "/audio/raga-kedar.mp3", artist: "Ustad Bade Ghulam Ali Khan", what: "khayal in Raga Kedar" },
  malkos: { src: "/audio/raga-malkos.mp3", artist: "Ustad Bade Ghulam Ali Khan", what: "khayal in Raga Malkauns" },
};

export const soundCredits = [
  "Sitar in Raga Shri by Ranjit Makkuni, CC BY-SA 3.0, via Wikimedia Commons",
  "Ustad Faiyaz Khan and Ustad Bade Ghulam Ali Khan via the Internet Archive",
];
