/** Fortune — xin xăm: shake the cup (button, drag, or shake the phone) until a stick falls out. */
import { signal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { locale } from '@/core/state';
import { GRADE_NAME, LOT_COUNT, getLot, oracleAnswers } from '@/data/fortune';
import { getEngine } from '@/engine/boot';
import type FortuneStage from '@/engine/stages/fortune/FortuneStage';
import { L, Panel, sheetOpen } from '../ui';

const energy = signal(0);
const result = signal<number | null>(null);
const oracle = signal<{ text: string; tone: string } | null>(null);
const motionOn = signal(false);

export default function FortuneScreen() {
  const loc = locale.value;
  const stageP = () => getEngine().stage<FortuneStage>('fortune');
  const arm = async () => {
    const n = 1 + Math.floor(Math.random() * LOT_COUNT);
    (await stageP()).arm(n, `${L('Quẻ', 'Lot')} ${n}`);
  };

  useEffect(() => {
    const offs: Array<() => void> = [];
    result.value = null;
    energy.value = 0;
    void stageP().then((s) => {
      s.resetSticks();
      void arm();
      offs.push(
        s.events.on('shake', (e) => (energy.value = e.energy)),
        s.events.on('stick', (e) => {
          result.value = e.number;
          sheetOpen.value = true;
        }),
      );
    });
    // Shaking the phone shakes the cup.
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      const g = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
      if (Math.abs(g - 9.8) > 7) void stageP().then((s) => s.shake(0.4));
    };
    window.addEventListener('devicemotion', onMotion);
    return () => {
      offs.forEach((off) => off());
      window.removeEventListener('devicemotion', onMotion);
    };
  }, []);

  const shake = async () => {
    type IOSMotion = typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };
    const DME = (window as unknown as { DeviceMotionEvent?: IOSMotion }).DeviceMotionEvent;
    if (!motionOn.value && DME?.requestPermission) {
      motionOn.value = true;
      void DME.requestPermission().catch(() => {});
    }
    (await stageP()).shake(0.6);
  };
  const again = async () => {
    result.value = null;
    (await stageP()).resetSticks();
    await arm();
  };
  const ask = () => {
    const pool = oracleAnswers(loc);
    if (pool.length) oracle.value = pool[Math.floor(Math.random() * pool.length)];
  };

  const lot = result.value ? getLot(result.value, loc) : null;
  if (result.value) {
    return (
      <Panel>
        <div class="spread">
          <div class="eyebrow">{L('Quẻ số', 'Lot')} {result.value}</div>
          {lot && <span class="badge">{GRADE_NAME[lot.grade][loc]}</span>}
        </div>
        {lot ? (
          <>
            <h1 class="title" style="text-align:center">{lot.title}</h1>
            <p class="verse">{lot.verse.map((line) => <>{line}<br /></>)}</p>
            <p class="body">{lot.meaning}</p>
            <table class="table">
              <tbody>
                {([['career', 'Công danh', 'Career'], ['wealth', 'Tài lộc', 'Wealth'], ['love', 'Tình duyên', 'Love'], ['family', 'Gia đạo', 'Family'], ['health', 'An khang', 'Well-being']] as const).map(([k, vi, en]) => (
                  <tr style="cursor:default"><td class="dim" style="white-space:nowrap;vertical-align:top">{L(vi, en)}</td><td>{lot[k]}</td></tr>
                ))}
              </tbody>
            </table>
            <p class="subtitle">{lot.advice}</p>
          </>
        ) : (
          <p class="body">{L('Quẻ này đang được chép lại — hãy xin quẻ khác.', 'This lot is still being written — please draw another.')}</p>
        )}
        <button class="btn full" onClick={again}>{L('Xin quẻ khác', 'Draw another')}</button>
      </Panel>
    );
  }
  return (
    <Panel>
      <div class="eyebrow">{L('Xin xăm', 'Fortune sticks')}</div>
      <h1 class="title">{L('Thành tâm nghĩ về điều bạn muốn hỏi', 'Hold your question sincerely in mind')}</h1>
      <p class="body">{L('Lắc ống xăm — nhấn nút, kéo trên ống, hoặc lắc điện thoại — cho tới khi một que rơi ra.', 'Shake the cup — press the button, drag on it, or shake your phone — until one stick falls out.')}</p>
      <div class="meter"><i style={`width:${energy.value * 100}%`} /></div>
      <button class="btn full" onClick={shake}>{L('Lắc', 'Shake')}</button>
      <hr class="rule" />
      <div class="eyebrow">{L('Hỏi nhanh: có hay không?', 'Quick oracle: yes or no?')}</div>
      {oracle.value && <p class="verse">{oracle.value.text}</p>}
      <button class="btn ghost full" onClick={ask}>{L('Hỏi quả cầu', 'Ask the oracle')}</button>
    </Panel>
  );
}
