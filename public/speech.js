// Reading aloud with the voice of the device (Web Speech API): no files, no network, nothing is sent by us.
const synth = self.speechSynthesis;
export const canSpeak = !!synth && "SpeechSynthesisUtterance" in self;

let job = 0; // the current reading: starting or stopping another one makes the old callbacks harmless
export let speaking = false;

// "it-IT" on computers and iPhone, "it_IT" on Android, "ita-ITA" on some phones. Better a voice that works offline.
const italian = () => {
  const all = synth.getVoices().filter((v) => /^ita?([-_]|$)/i.test(v.lang));
  return all.find((v) => v.localService) || all[0];
};
/** true when the device certainly has no Italian voice (the list can arrive late: empty = we don't know yet) */
export const noItalian = () => canSpeak && synth.getVoices().length > 0 && !italian();
if (canSpeak) synth.getVoices(); // asks for the list right away

// what is written for the eyes, made good for the ears
export const forEars = (s) => String(s)
  .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\uFE0E\u200D♂♀]/gu, "")
  .replace(/(\d)\.(?=\d{3}\b)/g, "$1") // 1.558 -> 1558
  .replace(/(\d)\s*[–-]\s*(?=\d)/g, "$1 a ")
  .replace(/\bkm\/h\b/g, "chilometri all'ora").replace(/\bkm\b/g, "chilometri").replace(/\bkg\b/g, "chili").replace(/\bcm\b/g, "centimetri")
  .replace(/(^|\D)1 chilometri\b/g, "$1un chilometro")
  .replace(/\s+/g, " ").trim();

export function hush() {
  job++;
  speaking = false;
  if (canSpeak) synth.cancel();
}

/**
 * Reads some pieces of text one after the other (short pieces: Chrome stops by itself in the long ones).
 * @param {string[]} parts
 * @param {{ onPart?: (i: number) => void, onEnd?: () => void }} [on]  onEnd: only when it was not interrupted
 */
export function speak(parts, on = {}) {
  hush();
  if (!canSpeak) return;
  const me = job;
  const list = parts.map(forEars);
  speaking = true;
  const next = (i) => {
    if (me !== job) return;
    if (i >= list.length) { speaking = false; on.onEnd?.(); return; }
    if (!list[i]) return next(i + 1);
    const u = new SpeechSynthesisUtterance(list[i]);
    u.lang = "it-IT";
    const v = italian();
    if (v) u.voice = v;
    u.rate = 0.95;
    u.onend = () => next(i + 1);
    u.onerror = () => { if (me === job) { speaking = false; on.onEnd?.(); } };
    on.onPart?.(i);
    synth.speak(u);
  };
  next(0);
}
