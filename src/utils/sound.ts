// Web Audio API арқылы нәзік дыбыстық сүйемелдеу (сыртқы аудио файлсыз жұмыс істейді)
class MuseumSoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playChime(freq = 528, duration = 0.14) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Дыбыс ойнату шектеулері болса үнсіз өту
    }
  }

  public playEraTransition() {
    this.playChime(392, 0.22);
    setTimeout(() => this.playChime(587.33, 0.26), 90);
  }

  public playAchievement() {
    this.playChime(523.25, 0.18);
    setTimeout(() => this.playChime(659.25, 0.18), 100);
    setTimeout(() => this.playChime(783.99, 0.28), 200);
  }
}

export const soundEngine = new MuseumSoundEngine();
