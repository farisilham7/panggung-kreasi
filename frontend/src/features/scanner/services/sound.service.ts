/* ==========================================
 * Beep Sound (Web Audio API)
 * Dibuat langsung lewat oscillator — tidak perlu file
 * audio eksternal, jadi tidak menambah beban asset.
 * ========================================== */

let audioCtx: AudioContext | null = null;

export function playBeep() {
  try {
    if (!audioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      audioCtx = new AudioCtx();
    }

    const ctx = audioCtx;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = 880;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.15);
  } catch {
    // Web Audio API tidak didukung browser ini — abaikan saja,
    // jangan sampai scanner error gara-gara suara gagal diputar.
  }
}
