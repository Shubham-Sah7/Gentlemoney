"use client"

let sharedAudioCtx: AudioContext | null = null
let masterBus: AudioNode | null = null
let noiseBuffer: AudioBuffer | null = null
let soundOn = true

/** One switch for every ruler and chart, set from the alert screen. */
export function isSoundEnabled(): boolean {
  return soundOn
}

export function setSoundOn(on: boolean): void {
  soundOn = on
}

/**
 * Runs `play` once audio is actually running. Browsers start the context
 * suspended until a user gesture, so the very first tick has to wait for
 * resume() or it is silently dropped.
 */
function withAudio(
  play: (ctx: AudioContext, out: AudioNode, now: number) => void
): void {
  if (typeof window === "undefined" || !soundOn) return
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!Ctor) return

    if (!sharedAudioCtx || !masterBus) {
      sharedAudioCtx = new Ctor()
      // Keeps fast drags (many overlapping ticks) from clipping
      const limiter = sharedAudioCtx.createDynamicsCompressor()
      limiter.connect(sharedAudioCtx.destination)
      masterBus = limiter
    }

    const ctx = sharedAudioCtx
    const out = masterBus
    if (ctx.state === "running") {
      play(ctx, out, ctx.currentTime)
    } else {
      void ctx
        .resume()
        .then(() => play(ctx, out, ctx.currentTime + 0.06))
        .catch(() => {})
    }
  } catch {
    // Audio is an enhancement; never let it break the interaction
  }
}

/**
 * Wakes the audio output on press, ahead of the click that plays a sound, so
 * the first tick is not swallowed while the device starts.
 */
export function primeAudio(): void {
  withAudio(() => {})
}

function getNoise(ctx: AudioContext): AudioBuffer {
  if (!noiseBuffer) {
    const length = Math.round(ctx.sampleRate * 0.02)
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
  }
  return noiseBuffer
}

function playTone(
  ctx: AudioContext,
  out: AudioNode,
  freq: number,
  start: number,
  peak: number,
  duration: number
): void {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = "sine"
  osc.frequency.setValueAtTime(freq, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.linearRampToValueAtTime(peak, start + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(out)
  osc.start(start)
  osc.stop(start + duration + 0.01)
}

/**
 * Dial detent for the 1–25% meter: a short click plus a soft wooden note that
 * climbs with the value. Preset stops (3/5/10%) ring a fifth above.
 */
export function playDialTick(pctVal: number, isPresetAnchor = false): void {
  withAudio((ctx, out, now) => {
    const clamped = Math.min(25, Math.max(1, pctVal))
    const note = 440 * Math.pow(2, clamped / 25)

    const click = ctx.createBufferSource()
    const band = ctx.createBiquadFilter()
    const clickGain = ctx.createGain()
    click.buffer = getNoise(ctx)
    band.type = "bandpass"
    band.frequency.value = 2600
    band.Q.value = 1.2
    clickGain.gain.setValueAtTime(0.35, now)
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014)
    click.connect(band)
    band.connect(clickGain)
    clickGain.connect(out)
    click.start(now)

    playTone(ctx, out, note, now, 0.22, 0.075)
    if (isPresetAnchor) playTone(ctx, out, note * 1.5, now, 0.14, 0.16)
  })
}

/** Two-note confirmation when a price alert is saved. */
export function playConfirmChime(): void {
  withAudio((ctx, out, now) => {
    playTone(ctx, out, 587.33, now, 0.2, 0.22)
    playTone(ctx, out, 880, now + 0.09, 0.2, 0.34)
  })
}
