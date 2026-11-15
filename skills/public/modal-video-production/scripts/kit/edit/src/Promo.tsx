import React from 'react';
import {
  AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, staticFile,
  useCurrentFrame, useVideoConfig, random,
} from 'remotion';
import manifest from './manifest.json';

export const FPS = 30;
const MUSIC = (manifest as unknown as { music: string | null }).music;
const XF = 24; // crossfade frames between scenes
const LEAD = 0.35; // seconds of picture before the voice starts
const TAIL = 0.75; // seconds after the voice ends

const C = {
  night: '#0b0e17', plate: '#131826', rule: '#2a3145',
  ink: '#f2eee4', mute: '#a9a69c', brass: '#d9b04a', brassLit: '#e8c66a',
};
const SERIF = '"Hoefler Text", "EB Garamond", "Iowan Old Style", Palatino, Georgia, serif';
const SANS = 'Inter, system-ui, -apple-system, "SF Pro Text", "Segoe UI", sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, "DejaVu Sans Mono", monospace';

type M = typeof manifest;
const line = (id: string) => (manifest as M).lines[id as keyof M['lines']];

type Scene = { id: string; minSec?: number; render: (dur: number) => React.ReactNode; captions?: boolean };

/* ---------- building blocks ---------- */

const Stars: React.FC<{ n?: number; seed?: string; opacity?: number }> = ({ n = 260, seed = 's', opacity = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = random(`${seed}x${i}`) * 1920;
        const y = random(`${seed}y${i}`) * 1080;
        const r = 0.6 + random(`${seed}r${i}`) * 1.8;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(f / (25 + random(`${seed}t${i}`) * 60) + i));
        const hue = random(`${seed}h${i}`);
        const col = hue > 0.86 ? C.brassLit : hue > 0.78 ? '#8fb3ff' : '#ffffff';
        return <div key={i} style={{ position: 'absolute', left: x + f * 0.04 * r, top: y, width: r, height: r,
          borderRadius: r, background: col, opacity: tw * 0.8, boxShadow: `0 0 ${r * 3}px ${col}` }} />;
      })}
    </AbsoluteFill>
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none',
    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)' }} />
);

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: 'overlay', pointerEvents: 'none' }}>
      <svg width="1920" height="1080">
        <filter id={`g${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 6} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${f % 6})`} />
      </svg>
    </AbsoluteFill>
  );
};

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, XF, dur - XF, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // warm light-leak sweeping across each scene change
  const leak = interpolate(f, [0, XF * 0.8, XF * 2.2], [0, 0.55, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lx = interpolate(f, [0, XF * 2.2], [-20, 120], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {children}
      <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', opacity: leak,
        background: `radial-gradient(ellipse 45% 80% at ${lx}% 40%, rgba(232,198,106,0.55), rgba(217,140,60,0.18) 45%, rgba(0,0,0,0) 70%)` }} />
    </AbsoluteFill>
  );
};

const Broll: React.FC<{ name: string; dur: number; dim?: number; from?: number; to?: number }> = ({ name, dur, dim = 0.35, from = 1.0, to = 1.12 }) => {
  const f = useCurrentFrame();
  const b = (manifest as M).broll[name as keyof M['broll']];
  const rate = Math.min(1, b.dur / (dur / FPS));
  const s = interpolate(f, [0, dur], [from, to]);
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <OffthreadVideo src={staticFile(b.file)} playbackRate={rate} muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(6,8,14,${dim})` }} />
    </AbsoluteFill>
  );
};

const AppWindow: React.FC<{ clip: string; dur: number; start: number; rate?: number; label: string; kicker: string }> = ({ clip, dur, start, rate = 1, label, kicker }) => {
  const f = useCurrentFrame();
  const c = (manifest as M).clips[clip as keyof M['clips']];
  const cut = (manifest as unknown as { cuts: Record<string, { zoom?: [number, number]; origin?: string; keys?: [number, number][] }> }).cuts[clip];
  const enter = interpolate(f, [0, 22], [0, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const push = interpolate(f, [0, dur], [1, 1.045]);
  const W = 1600, H = 900;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <Stars n={180} seed={clip} opacity={0.55} />
      <div style={{ position: 'absolute', left: (1920 - W) / 2, top: 110, width: W, height: H,
        transform: `translateY(${(1 - enter) * 40}px) scale(${push})`, opacity: enter,
        borderRadius: 18, overflow: 'hidden', border: `1px solid ${C.rule}`,
        boxShadow: `0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(217,176,74,0.08), 0 0 80px rgba(217,176,74,0.10)` }}>
        <div style={{ width: W, height: H, transformOrigin: cut.origin ?? '50% 50%',
          transform: `scale(${cut.keys  // optional [[sec, zoom], ...] in CUTS, e.g. hold on a card, open out after the click
            ? interpolate(f, cut.keys.map((k) => k[0] * FPS), cut.keys.map((k) => k[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
            : interpolate(f, [0, dur], [cut.zoom?.[0] ?? 1, cut.zoom?.[1] ?? 1], { easing: Easing.inOut(Easing.quad) })})` }}>
          <OffthreadVideo src={staticFile(c.file)} startFrom={Math.round(start * FPS)} playbackRate={rate} muted
            style={{ width: W, height: H, objectFit: 'cover' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: (1920 - W) / 2, top: 44, display: 'flex', alignItems: 'baseline', gap: 18,
        opacity: enter }}>
        <span style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 5, color: C.brass, textTransform: 'uppercase' }}>{kicker}</span>
        <span style={{ fontFamily: SERIF, fontSize: 40, color: C.ink, fontStyle: 'italic' }}>{label}</span>
      </div>
    </AbsoluteFill>
  );
};

const Words: React.FC<{ text: string; size: number; delay?: number; italic?: boolean; color?: string; per?: number }> = ({ text, size, delay = 0, italic, color = C.ink, per = 4 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: SERIF, fontSize: size, lineHeight: 1.12, color, fontStyle: italic ? 'italic' : 'normal',
      textAlign: 'center', textShadow: '0 2px 6px rgba(0,0,0,0.85), 0 4px 34px rgba(0,0,0,0.75)' }}>
      {text.split(' ').map((w, i) => {
        const t = f - delay - i * per;
        const o = interpolate(t, [0, 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const y = interpolate(t, [0, 18], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
        const bl = interpolate(t, [0, 14], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return <span key={i} style={{ display: 'inline-block', opacity: o, transform: `translateY(${y}px)`, filter: `blur(${bl}px)`, marginRight: size * 0.26 }}>{w}</span>;
      })}
    </div>
  );
};

const Eyebrow: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - delay, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ls = interpolate(f - delay, [0, 40], [14, 8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: ls, color: C.brass, opacity: o, textTransform: 'uppercase', marginBottom: 26 }}>{text}</div>;
};

const Counter: React.FC<{ to: number; label: string; delay: number; big?: boolean }> = ({ to, label, delay, big }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - delay, [0, big ? 70 : 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ textAlign: 'center', opacity: Math.min(1, p * 3), minWidth: 260 }}>
      <div style={{ fontFamily: SERIF, fontSize: big ? 168 : 92, color: big ? C.ink : C.brassLit, fontVariantNumeric: big ? 'lining-nums' : 'oldstyle-nums', textShadow: '0 4px 34px rgba(0,0,0,0.75)' }}>{Math.round(to * p).toLocaleString('en-US')}</div>
      <div style={{ fontFamily: MONO, fontSize: big ? 22 : 17, letterSpacing: 5, color: big ? C.brassLit : C.mute, textTransform: 'uppercase', marginTop: 6 }}>{label}</div>
    </div>
  );
};

const Caption: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 28 }}>
      <div style={{ opacity: o, maxWidth: 1400, textAlign: 'center', fontFamily: SANS, fontSize: 30, lineHeight: 1.35,
        color: C.ink, background: 'rgba(8,10,18,0.72)', padding: '10px 22px', borderRadius: 10,
        border: `1px solid rgba(217,176,74,0.18)` }}>{text}</div>
    </AbsoluteFill>
  );
};

type Tool = { repo: string; role: string; stage: string; health: number; license: string; stars: number };
const ToolCard: React.FC<{ t: Tool; i: number }> = ({ t, i }) => {
  const f = useCurrentFrame();
  const d = 10 + i * 9;
  const p = interpolate(f - d, [0, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)) });
  const hp = interpolate(f - d - 10, [0, 30], [0, t.health], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stageCol: Record<string, string> = { Classic: '#10b981', Hot: '#ef4444', Mature: '#3b82f6', Declining: '#a78bfa', Rising: '#f97316' };
  return (
    <div style={{ width: 400, padding: '26px 28px', borderRadius: 16, background: 'rgba(19,24,38,0.86)',
      border: `1px solid ${C.rule}`, opacity: p, transform: `translateY(${(1 - p) * 50}px)`,
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
      <div style={{ fontFamily: MONO, fontSize: 16, letterSpacing: 4, color: C.brass, textTransform: 'uppercase' }}>{t.role}</div>
      <div style={{ fontFamily: SERIF, fontSize: 40, color: C.ink, margin: '8px 0 14px' }}>{t.repo.split('/')[1]}</div>
      <div style={{ fontFamily: MONO, fontSize: 15, color: C.mute }}>{t.repo}</div>
      <div style={{ display: 'flex', gap: 10, marginTop: 16, alignItems: 'center', fontFamily: SANS, fontSize: 17, color: C.ink }}>
        <span style={{ padding: '3px 10px', borderRadius: 99, border: `1px solid ${stageCol[t.stage] ?? C.mute}`, color: stageCol[t.stage] ?? C.mute }}>{t.stage}</span>
        <span style={{ color: C.mute }}>{t.license}</span>
        <span style={{ marginLeft: 'auto', color: C.brassLit }}>★ {(t.stars / 1000).toFixed(1)}k</span>
      </div>
      <div style={{ marginTop: 16, height: 6, borderRadius: 3, background: '#222a3d' }}>
        <div style={{ width: `${hp}%`, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${C.brass}, ${C.brassLit})` }} />
      </div>
      <div style={{ fontFamily: MONO, fontSize: 14, color: C.mute, marginTop: 6 }}>health {Math.round(hp)}</div>
    </div>
  );
};

/* ---------- the film ---------- */

const SCENES: Scene[] = [
  { id: '01-hook', minSec: 5, render: (d) => (
    <>
      <Broll name="s1-sky" dur={d} dim={0.45} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 160 }}>
        <Counter to={43210246} label="stars, in one hand-picked collection" delay={6} big />
        <div style={{ height: 22 }} />
        <Words text="Proof of what developers trust." size={60} delay={44} italic color={C.brassLit} />
      </AbsoluteFill>
    </>
  ) },
  { id: '02-pile', minSec: 4.5, render: (d) => (
    <>
      <Broll name="s2-astrolabe" dur={d} dim={0.5} from={1.08} to={1.0} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Eyebrow text="An instrument for your stars" />
        <Words text="Why rebuild" size={92} delay={6} italic />
        <div style={{ height: 16 }} />
        <Words text="what already shines?" size={92} delay={30} italic color={C.brassLit} />
      </AbsoluteFill>
    </>
  ) },
  { id: '03-map', captions: true, render: (d) => (
    <>
      <AppWindow clip="map" dur={d} start={(manifest as M).cuts.map.start} rate={(manifest as M).cuts.map.rate} kicker="Map" label="39 constellations of solved problems" />
      <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'flex-end', padding: '170px 200px 0 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, background: 'rgba(11,14,23,0.78)', padding: '26px 30px', borderRadius: 16, border: `1px solid ${C.rule}` }}>
          <Counter to={2408} label="repos mapped" delay={30} />
          <Counter to={39} label="constellations" delay={70} />
          <Counter to={29} label="landscape reports" delay={110} />
        </div>
      </AbsoluteFill>
    </>
  ) },
  { id: '04-risk', captions: true, render: (d) => (
    <AppWindow clip="risk" dur={d} start={(manifest as M).cuts.risk.start} rate={(manifest as M).cuts.risk.rate} kicker="Health" label="build on what lasts" />
  ) },
  { id: '05-reports', captions: true, render: (d) => (
    <AppWindow clip="reports" dur={d} start={(manifest as M).cuts.reports.start} rate={(manifest as M).cuts.reports.rate} kicker="Reports" label="the best, the best maintained, the biggest communities" />
  ) },
  { id: '06-ask', captions: true, render: (d) => (
    <AppWindow clip="ask" dur={d} start={(manifest as M).cuts.ask.start} rate={(manifest as M).cuts.ask.rate} kicker="Ask" label="a treasury your agents can read" />
  ) },
  { id: '07-meta', captions: true, render: (d) => (
    <>
      <Broll name="s3-galaxy" dur={d} dim={0.55} />
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 120 }}>
        <Eyebrow text="Picked by Astrolab, from my own stars" />
        <Words text="Made entirely from these stars." size={70} delay={4} italic />
        <div style={{ display: 'flex', gap: 26, marginTop: 70 }}>
          {(manifest as M).tools.map((t, i) => <ToolCard key={t.repo} t={t} i={i} />)}
        </div>
      </AbsoluteFill>
    </>
  ) },
  { id: '08-cta', minSec: 7, render: (d) => (
    <>
      <Broll name="s4-align" dur={d} dim={0.68} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Eyebrow text="GitHub" delay={4} />
        <Words text="Astrolab" size={190} delay={10} />
        <div style={{ height: 18 }} />
        <Words text="Don't rebuild. Build on the stars." size={56} delay={34} italic color={C.brassLit} per={3} />
        <div style={{ height: 50 }} />
        <CTA />
      </AbsoluteFill>
      <Disclosure />
    </>
  ) },
];

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [70, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ opacity: o, fontFamily: MONO, fontSize: 30, letterSpacing: 3, color: C.night, background: C.brass,
      padding: '16px 34px', borderRadius: 6 }}>star-astrolab.vercel.app  →</div>
  );
};

const Disclosure: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 26 }}>
    <div style={{ fontFamily: SANS, fontSize: 18, color: 'rgba(242,238,228,0.82)', background: 'rgba(8,10,18,0.55)', padding: '4px 12px', borderRadius: 6 }}>
      {(manifest as M).disclosure}
    </div>
  </AbsoluteFill>
);

// With out/cue.json (music_cue.py) every scene is a whole number of music bars, so cuts land on the beat.
const CUE = ((manifest as unknown as { cue?: Record<string, number> }).cue) ?? {};
const sceneFrames = (s: Scene) => {
  const vo = line(s.id).dur;
  const need = Math.max(s.minSec ?? 0, LEAD + vo + TAIL);
  return Math.round((CUE[s.id] ?? need) * FPS) + XF;
};

// Accents from `earshot sfx render` (in edit/public/sfx/), placed by scene id + seconds into the scene,
// e.g. { id: '01-hook', at: () => 1.8, file: 'sfx/click.wav', vol: 0.6 }. See SKILL.md "Scoring to picture".
const SFX: { id: string; at: () => number; file: string; vol: number }[] = [];

export const totalFrames = () => SCENES.reduce((a, s) => a + sceneFrames(s) - XF, XF);

// Music sits higher in the gaps and dips under every spoken line, so the voice stays clear on a
// phone in a noisy place while the bed is still heard between lines. Ramps are ~0.3 s.
const BED = 0.34, UNDER = 0.17, RAMP = 9;
const voiceSpans = (): [number, number][] => {
  let at = 0;
  return SCENES.map((s) => {
    const start = at + Math.round(LEAD * FPS);
    at += sceneFrames(s) - XF;
    return [start, start + Math.round(line(s.id).dur * FPS)] as [number, number];
  });
};
const musicVolume = (f: number) => {
  const T = totalFrames();
  const ending = interpolate(f, [0, 45, T - 150, T - 110, T - 40, T], [0, BED, BED, 0.6, 0.6, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (f >= T - 150) return ending;
  const duck = Math.max(0, ...voiceSpans().map(([a, b]) =>
    interpolate(f, [a - RAMP, a, b, b + RAMP], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  return ending * (1 - duck * (1 - UNDER / BED));
};

export const Promo: React.FC<{ captions?: boolean }> = ({ captions = true }) => {
  const { fps } = useVideoConfig();
  let at = 0;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {SCENES.map((s) => {
        const dur = sceneFrames(s);
        const from = at;
        at += dur - XF;
        const l = line(s.id);
        const voFrom = Math.round(LEAD * fps);
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
            <Fade dur={dur}>{s.render(dur)}</Fade>
            <Sequence from={voFrom}><Audio src={staticFile(l.file)} volume={1} /></Sequence>
            {SFX.filter((x) => x.id === s.id).map((x) => (
              <Sequence key={x.file} from={Math.round(x.at() * fps)}><Audio src={staticFile(x.file)} volume={x.vol} /></Sequence>
            ))}
            {captions && s.captions && (
              <Sequence from={voFrom} durationInFrames={Math.round(l.dur * fps) + 8}>
                <Caption text={l.text} dur={Math.round(l.dur * fps) + 8} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {MUSIC && (
        <Audio src={staticFile(MUSIC)}
          volume={musicVolume} />
      )}
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* ---------- 4:5 LinkedIn feed cut: film letterboxed, title above, big captions below ---------- */

export const timeline = () => {
  let at = 0;
  return SCENES.map((s) => {
    const dur = sceneFrames(s); const from = at; at += dur - XF;
    const l = line(s.id);
    return { id: s.id, from: from + Math.round(LEAD * FPS), dur: Math.round(l.dur * FPS) + 8, text: l.text };
  });
};

const FeedCaption: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ opacity: o, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: 1.28, color: C.ink, textAlign: 'center' }}>
      {text}
    </div>
  );
};

export const PromoFeed: React.FC = () => {
  const f = useCurrentFrame();
  const W = 1080, filmH = Math.round(1080 * 9 / 16);
  const top = 250;
  const headO = interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <Stars n={120} seed="feed" opacity={0.5} />
      <div style={{ position: 'absolute', top: 70, width: W, textAlign: 'center', opacity: headO }}>
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 8, color: C.brass }}>GITHUB</div>
        <div style={{ fontFamily: SERIF, fontSize: 96, color: C.ink, lineHeight: 1 }}>Astrolab</div>
      </div>
      <div style={{ position: 'absolute', top, left: 0, width: W, height: filmH, overflow: 'hidden',
        borderTop: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}` }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${W / 1920})`, transformOrigin: '0 0' }}>
          <Promo captions={false} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: top + filmH + 50, left: 70, width: W - 140, height: 330,
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
        {timeline().map((t) => (
          <Sequence key={t.id} from={t.from} durationInFrames={t.dur} layout="none">
            <FeedCaption text={t.text} dur={t.dur} />
          </Sequence>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 46, width: W, textAlign: 'center', fontFamily: MONO, fontSize: 24,
        letterSpacing: 2, color: C.brassLit }}>star-astrolab.vercel.app</div>
    </AbsoluteFill>
  );
};
