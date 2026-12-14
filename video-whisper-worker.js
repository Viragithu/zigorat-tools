// زیرنویس خودکار ویدئوساز: صدا را روی خود دستگاه با مدل Whisper به متن تبدیل می‌کند.
// کتابخانه و مدل بار اول از اینترنت دانلود می‌شوند و بعد در حافظهٔ مرورگر می‌مانند.
const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/+esm';
let pipe = null, cur = '';

self.onmessage = async e => {
  const {model, lang, audio, dur} = e.data;
  try {
    const T = await import(LIB);
    T.env.allowLocalModels = false;
    if (!pipe || cur !== model) {
      self.postMessage({type: 'status', s: 'دانلود مدل…', p: 0});
      pipe = await T.pipeline('automatic-speech-recognition', model, {
        dtype: 'q8', device: 'wasm',
        progress_callback: p => self.postMessage({type: 'progress', p}),
      });
      cur = model;
    }
    // تکه‌تکه (هر ۳۰ ثانیه) تا پیشرفت دیده شود
    const SR = 16000, CH = 30 * SR, chunks = [];
    for (let off = 0; off < audio.length; off += CH) {
      const part = audio.subarray(off, Math.min(audio.length, off + CH));
      const t0 = off / SR;
      self.postMessage({type: 'status', s: `تبدیل صدا به متن: ${Math.round(t0)} از ${Math.round(dur)} ثانیه`, p: .5 + .5 * off / audio.length});
      if (rms(part) < 0.003) continue; // سکوت
      const out = await pipe(part, {language: lang, task: 'transcribe', return_timestamps: true});
      for (const c of out.chunks || [{text: out.text, timestamp: [0, part.length / SR]}]) {
        const [a, b] = c.timestamp || [0, null];
        chunks.push({text: c.text, timestamp: [t0 + (a || 0), b == null ? null : t0 + b]});
      }
    }
    self.postMessage({type: 'done', out: {chunks}});
  } catch (err) {
    self.postMessage({type: 'error', msg: String(err?.message || err)});
  }
};
function rms(a) { let s = 0; for (let i = 0; i < a.length; i += 4) s += a[i] * a[i]; return Math.sqrt(s / (a.length / 4)); }
