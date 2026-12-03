import { useRef, useState } from 'react';
import { Primary } from './Shared.jsx';

const asset = (file) => `${import.meta.env.BASE_URL}assets/intro-${file}`;

const slides = [
  {
    frame: '4002:55051',
    title: '내가 찾던 지원사업이 여기에!',
    description: ['나의 정보를 입력하고', '맞춤 지원 사업을 추천받아보세요'],
    Artwork: Recommendation,
  },
  {
    frame: '4002:55059',
    title: '한눈에 알아보는 자격 요건',
    description: ['직관적인 신청 과정으로', '간편하게 신청해요'],
    Artwork: Eligibility,
  },
  {
    frame: '4002:55067',
    title: '정보가 너무 많아 힘들다면?',
    description: ['궁금한 부분은', 'SOAR AI에게 바로 물어봐요'],
    Artwork: Assistant,
  },
];

function Layer({ file, x, y, width, transform }) {
  return (
    <img
      alt=""
      className="pointer-events-none absolute block max-w-none select-none"
      draggable="false"
      src={asset(file)}
      style={{ left: x, top: y, width, transform }}
    />
  );
}

function Recommendation() {
  return (
    <>
      <Layer file="07edf.svg" x={17} y={19} transform="rotate(-90deg)" />
      <div className="absolute top-[19px] left-[11px] size-[172.667px] overflow-clip">
        <Layer file="48dd3.png" x={0} y={0} width={172.667} />
        <Layer file="d4565.svg" x={65} y={15} />
        <span className="absolute top-[80.1px] left-[138.36px] h-[7.485px] w-[1.996px] rotate-[24.06deg] skew-x-[3.07deg] rounded-[1px] bg-linear-to-b from-[#ffedab] from-51% to-[#f5d562]" />
        <span className="absolute top-[80.1px] left-[143.42px] h-[10.46px] w-[1.998px] rotate-[32.52deg] -skew-x-2 rounded-[1px] bg-linear-to-b from-[#ffedab] from-51% to-[#f5d562]" />
        <span className="absolute top-[86.12px] left-[146.93px] h-[8.143px] w-[1.987px] rotate-[47.01deg] scale-y-99 skew-x-[-5.76deg] rounded-[1px] bg-linear-to-b from-[#ffedab] from-51% to-[#f5d562]" />
      </div>
    </>
  );
}

function Eligibility() {
  return (
    <>
      <Layer file="1b608.svg" x={17} y={14.04} transform="rotate(-12.03deg)" />
      <Layer file="7e4ce.svg" x={132.5} y={83.25} transform="translate(-50%, -50%) rotate(30deg)" />
      <div className="absolute top-[31.04px] left-[-6px] size-[172.667px] overflow-clip">
        <Layer file="db3f4.png" x={7} y={7} width={157} />
        <Layer file="34739.svg" x={61.38} y={48.54} transform="translate(-50%, -50%) rotate(167.48deg) scaleY(-1)" />
        <Layer file="fafbb.svg" x={139} y={90} />
        <Layer file="b1a3f.svg" x={99} y={-1} />
      </div>
      <Layer file="096a1.svg" x={153} y={85.04} />
      <Layer file="a547f.svg" x={134} y={49.04} />
    </>
  );
}

const assistantDetails = [
  ['8fe9a.svg', 133.8, 125.62],
  ['3ab50.svg', 124.13, 118.54],
  ['f42c1.svg', 125.05, 119.33, 162.53],
  ['71bc3.svg', 124.18, 118.7],
  ['1f831.svg', 125.22, 110.64],
  ['2e1e9.svg', 147.86, 105.74],
  ['d54d5.svg', 112.03, 176.82],
  ['d5855.svg', 98.79, 167.12],
];

function Assistant() {
  return (
    <>
      <Layer file="6cf08.svg" x={64} y={73} transform="scaleX(-1)" />
      <div className="absolute top-[24px] left-[32px] size-[146px] rounded-t-[16px] border-x-4 border-t-4 border-[#b6d4ff]" />
      <div
        className="absolute top-[44px] left-[48px] size-[42px] rounded-[21px_21px_21px_0]"
        style={{ background: 'linear-gradient(129.47deg, #cee3ff 1.2289%, #a0caff 66.106%, #2485ff 110.52%)' }}
      >
        <Layer file="434e6.svg" x={9.73} y={11.26} />
        <Layer file="7e5a6.svg" x={20.73} y={11.16} />
        <Layer file="6b5fa.svg" x={14.01} y={29.82} transform="translate(-50%, -50%) rotate(-10.15deg) skewX(0.18deg)" />
      </div>
      <Layer file="1ee47.svg" x={18} y={97} />
      <div
        className="absolute top-[28px] left-[84px] h-[10px] w-[43px] rounded-b"
        style={{ background: 'linear-gradient(76.75deg, #bcd8ff 25.098%, #f4f9ff 97.404%)' }}
      />
      <Layer file="26fcd.png" x={63.91} y={64} width={136} transform="scaleX(-1)" />
      {assistantDetails.map(([file, x, y, angle = 180]) => (
        <Layer
          key={file}
          file={file}
          x={x}
          y={y}
          transform={`translate(-50%, -50%) rotate(${angle}deg) scaleY(-1)`}
        />
      ))}
      <Layer file="46f0f.svg" x={81.13} y={140.1} />
    </>
  );
}

export function Splash({ onComplete }) {
  return (
    <div className="scene-splash absolute inset-0 z-50 bg-brand" data-node-id="4002:54735" onAnimationEnd={event => {
      if (event.target === event.currentTarget) onComplete();
    }}>
      <div className="absolute top-[27.69%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[15px]">
        <div className="flex h-[87.885px] w-[90.884px] items-center justify-center">
          {/* Original geometry from public/assets/intro-logo.svg, inlined to animate its strokes. */}
          <svg aria-hidden="true" className="block translate-x-[0.097px] -translate-y-[1.35px] rotate-[4.13deg]" preserveAspectRatio="none" overflow="visible" width="85.1991" height="84.6605" viewBox="0 0 85.1991 84.6605" fill="none">
            <circle className="splash-dot" cx="73.6716" cy="28.1948" r="5.20947" fill="white" strokeWidth="0.146189" stroke="white" />
            <path className="splash-stroke splash-stroke-first" pathLength="1" d="M51.5956 37.1886L34.8914 56.0333C23.7223 67.6675 26.9303 78.7597 34.0032 79.5162C42.5429 80.4294 48.1809 62.3817 28.1588 51.2311C14.1344 43.4206 9.80435 43.7469 6.46443 43.9882L65.9185 2.70172" strokeWidth="6.57851" strokeLinejoin="bevel" stroke="white" />
            <path className="splash-stroke splash-stroke-second" pathLength="1" d="M51.8628 63.7405L70.7441 72.6655L73.2416 41.9266" strokeWidth="6.57851" strokeLinejoin="bevel" stroke="white" />
          </svg>
        </div>
        <img alt="SOAR" className="splash-wordmark relative -top-[0.485px]" src={asset('wordmark.svg')} />
      </div>
    </div>
  );
}

export default function Intro({ stage, onNext, onSkip, onSelect }) {
  const touchStart = useRef(null);
  const index = Number(stage.at(-1));
  const { frame, title, description, Artwork } = slides[index];
  const last = index === slides.length - 1;
  const pending = useRef(null);
  const [motion, setMotion] = useState(null);

  function select(target) {
    if (pending.current !== null || target === index) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onSelect(target);
      return;
    }
    pending.current = target;
    setMotion({ phase: 'exit', direction: target > index ? 1 : -1 });
  }

  function finishPhase(event) {
    if (event.target !== event.currentTarget) return;
    if (event.animationName === 'onboarding-text-exit') {
      onSelect(pending.current);
      setMotion(current => ({ ...current, phase: 'enter' }));
    }
    if (event.animationName === 'onboarding-text-enter') {
      pending.current = null;
      setMotion(null);
    }
  }

  function handleNext() {
    if (pending.current !== null) return;
    if (last) onNext();
    else select(index + 1);
  }

  function handlePointerDown(event) {
    if (event.pointerType === 'touch') touchStart.current = [event.clientX, event.clientY];
  }

  function handlePointerUp(event) {
    if (!touchStart.current) return;
    const [x, y] = touchStart.current;
    touchStart.current = null;
    const distance = event.clientX - x;
    if (Math.abs(distance) < 48 || Math.abs(distance) <= Math.abs(event.clientY - y)) return;
    const target = index + (distance < 0 ? 1 : -1);
    if (target >= 0 && target < slides.length) select(target);
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-y-auto overscroll-contain bg-white" data-node-id={frame}>
      <div
        className="flex min-h-[340px] flex-1 touch-pan-y flex-col items-center justify-center px-2 pt-[21px] text-center"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { touchStart.current = null; }}
      >
        <div
          key={index}
          className={`onboarding-content ${motion?.phase ?? ''}`}
          style={motion ? { '--slide-in': `${35 * motion.direction}px`, '--slide-out': `${-35 * motion.direction}px` } : undefined}
        >
          <div className="onboarding-art relative size-[200px] shrink-0" aria-hidden="true">
            <Artwork />
          </div>
          <div className="onboarding-copy" onAnimationEnd={finishPhase}>
            <h1 className="mt-4 text-[clamp(20px,6.67vw,24px)] leading-[29px] font-semibold tracking-normal text-[#1a1b1f]">{title}</h1>
            <p className="mt-[19px] text-base leading-6 font-medium text-[#919090]">
              {description[0]}<br />{description[1]}
            </p>
          </div>
        </div>
      </div>
      <footer className="onboarding-footer shrink-0 px-4 pb-[21px]">
        <div className="flex h-9 justify-center" aria-label="온보딩 화면 선택" role="group">
          <div className="flex h-8">
            {slides.map((slide, position) => (
              <button
                key={slide.frame}
                type="button"
                className="onboarding-page h-full cursor-pointer rounded-sm"
                aria-label={`온보딩 ${position + 1} / ${slides.length}`}
                aria-current={position === index ? 'step' : undefined}
                onClick={() => select(position)}
              />
            ))}
          </div>
        </div>
        <Primary className="onboarding-cta" onClick={handleNext} aria-label={last ? '시작하기' : '다음'}>
          <span aria-hidden="true" data-visible={!last}>다음</span>
          <span aria-hidden="true" data-visible={last}>시작하기</span>
        </Primary>
        <div className="h-11">
          <button
            type="button"
            className={`onboarding-skip h-full w-full cursor-pointer rounded-lg font-bold text-[#919090] ${index === 0 ? 'text-sm leading-5' : 'text-[13px] tracking-[0.52px]'}`}
            inert={last}
            aria-hidden={last}
            onClick={() => { if (pending.current === null) onSkip(); }}
          >
            건너뛰기
          </button>
        </div>
      </footer>
    </div>
  );
}
