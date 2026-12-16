import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Dictation Studio</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Dictation Studio</h1><p>Voice-first writing workspace with live transcript controls.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type Recognition = { continuous: boolean; interimResults: boolean; lang: string; onresult: ((e: RecognitionEvent) => void) | null; onend: (() => void) | null; onerror: ((e: {error: string}) => void) | null; start(): void; stop(): void };
const speech = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
const Speech = speech.SpeechRecognition || speech.webkitSpeechRecognition;
let segments: core.Segment[] = [];
let recognition: Recognition | null = null;
let running = false;
let demoTimer: number | undefined;
view('<div class="split"><section class="panel stack"><div class="row between"><h2>Transcript</h2><span class="pill" id="count">0 words</span></div><label class="field">Editable text<textarea id="editor" rows="11" placeholder="Start dictating or try the sample…"></textarea></label><div class="row"><button id="copy">Copy text</button><button id="clear">Clear</button></div><p class="status" role="status" id="notice"></p></section><aside class="panel stack"><h2>Capture controls</h2><label class="field">Language<select id="lang"><option value="en-US">English (US)</option><option value="ru-RU">Russian</option><option value="hy-AM">Armenian</option></select></label><button class="primary" id="record">Start microphone</button><button id="sample">Play sample transcript</button><p class="muted">Microphone recognition depends on browser support and may use an online service operated by the browser vendor. The sample runs locally.</p><div class="pill" id="state">Idle</div></aside></div>');
const editor = el<HTMLTextAreaElement>('#editor');
const notice = (s: string) => { el('#notice').textContent = s; };
const update = () => { el('#count').textContent = core.wordCount(editor.value) + ' words'; };
const state = (active: boolean) => {
  running = active; el('#state').textContent = active ? 'Listening' : 'Idle';
  el('#record').textContent = active ? 'Stop capture' : 'Start microphone';
  el<HTMLButtonElement>('#sample').disabled = active;
  editor.readOnly = active;
};
editor.oninput = update;
el('#record').onclick = () => {
  if (running) { recognition?.stop(); window.clearInterval(demoTimer); state(false); return; }
  if (!Speech) { notice('Speech recognition is unavailable in this browser. Try the sample.'); return; }
  recognition = new Speech(); recognition.continuous = true; recognition.interimResults = true;
  recognition.lang = el<HTMLSelectElement>('#lang').value;
  const prefix = editor.value.trim(); segments = [];
  recognition.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) segments = core.mergeSegments(segments,{id:i,text:e.results[i][0].transcript,final:e.results[i].isFinal});
    editor.value = [prefix,...segments.map(s=>s.text.trim())].filter(Boolean).join(' '); update();
  };
  recognition.onerror = e => { notice('Recognition error: ' + e.error); state(false); };
  recognition.onend = () => state(false);
  try { recognition.start(); state(true); notice('Listening for speech.'); } catch { state(false); notice('Could not start recognition.'); }
};
el('#sample').onclick = () => {
  const words = 'The release review is on Friday. Please share the accessibility findings before the meeting.'.split(' ');
  let index = 0; editor.value = ''; state(true); notice('Playing a local sample.');
  demoTimer = window.setInterval(() => {
    editor.value = words.slice(0,++index).join(' '); update();
    if (index >= words.length) { window.clearInterval(demoTimer); state(false); notice('Sample complete.'); }
  },180);
};
el('#clear').onclick = () => { recognition?.stop(); window.clearInterval(demoTimer); state(false); editor.value=''; update(); notice('Transcript cleared.'); };
el('#copy').onclick = async () => { try { await navigator.clipboard.writeText(editor.value); notice('Copied.'); } catch { notice('Clipboard unavailable. Select the text to copy it.'); } };

