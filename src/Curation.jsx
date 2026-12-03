import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Asset, BookmarkIcon, Header, Primary } from './Shared';
import { ArchiveScreen, CalendarScreen, DetailScreen, HomeScreen } from './Dashboard';
import './curation.css';
import successArtwork from '../public/assets/cur-success-art.svg?raw';

const seoul = '강남구 강동구 강북구 강서구 관악구 구로구 서대문구 금천구 노원구 동대문구 동작구 서초구 성북구 송파구 양천구 영등포구 용산구 은평구 종로구 중구 중랑구 광진구 도봉구 마포구 성동구'.split(' ');
const gyeonggi = '수원시 성남시 고양시 용인시 화성시 부천시 남양주시 안산시 평택시 안양시 파주시 시흥시 김포시 광주시 의정부시 하남시 광명시 군포시 양주시 오산시 이천시 구리시 안성시 의왕시 포천시 양평군 여주시 동두천시 과천시 가평군 연천군'.split(' ');
const residenceHelp = '지원사업은 주민등록상 거주지를 기준으로 제공돼요.';
const noAdditionalConditions = '해당 없음';
const questions = [
  { key: 'region', label: '지역', title: '거주하시는 지역을 알려주세요', description: residenceHelp, hint: '첫 질문부터 차근차근 답해볼까요?' },
  { key: 'job', label: '직업', title: '현재 어떤 일을 하고 계신가요?', description: '현재의 근로 상태에 맞는 지원 사업을 찾아드려요.', rows: [['직장인', '미취업자', '단기근로자'], ['일용근로자', '자영업자', '프리랜서'], ['영농종사자', '(예비)창업자', '해당없음']] },
  { key: 'school', label: '학력', title: '최종 학력을 알려주세요', rows: [['고졸미만', '고교재학', '고졸예정'], ['고교졸업', '대학재학', '대졸예정'], ['대학졸업', '석·박사']] },
  { key: 'conditions', label: '추가 조건', title: '추가 지원 조건을 선택하세요', description: '중복 선택도 가능해요', hint: '거의 다 왔어요!', rows: [['지역인재', '중소기업', '기혼자', '군인'], ['농업인', '한부모가정', '기초생활수급자'], ['장애인', noAdditionalConditions]] },
  { key: 'income', label: '월 소득', title: '소득 구간을 선택하세요', hint: '잘 몰라도 괜찮아요', options: ['기초생활수급자', '무소득 또는 월 50만 원 이하', '월 소득 50 ~ 150만 원', '월 소득 150 ~ 250만 원', '월 소득 250만 원 이상', '잘 모르겠어요'] },
  { key: 'keywords', label: '관심 키워드', title: '관심 있는 키워드를 선택해주세요', description: '최대 5개까지 선택 가능해요', hint: '이제 정확한 추천을 받을 수 있겠는데요?' },
];

const categories = [
  { label: '일자리', icon: 'work', rows: [['일자리 전체', '취 · 창업 컨설팅', '면접 지원'], ['멘토 · 멘티', '인턴십&연수&공고', '창업 자금 지원']] },
  { label: '주거', icon: 'home', rows: [['주거 전체', '신혼부부 주거지원', '청년 주거지원'], ['여성 주거지원']] },
  { label: '교육', icon: 'education', rows: [['교육 전체', '주거 교육', '안전 교육'], ['예술 교육', '마케팅 교육', '인문 교육'], ['요리 교육', '취 · 창업 교육', '금융 교육'], ['독서실 지원']] },
  { label: '복지문화', icon: 'culture', rows: [['복지문화 전체', '문화행사', '심리상담'], ['의료 지원', '공간 지원', '물품 지원'], ['소상공인 지원', '장애인 지원', '양육 지원'], ['교통비 지원', '병역 지원']] },
];

const programs = [
  ['상시모집', '청년 어학 자격시험 응시료 지원 사업', '#응시료&수강료 지원'],
  ['D-DAY', '강남 청년 일자리 CATCH 프로젝트', '창업컨설팅  #인턴십&연수&공고'],
  ['사업종료', '인공지능(AI)을 활용한 면접, 자기소개서 분석 진단 서비스 운영', '#응시료&수강료 지원'],
  ['D-DAY', '미취업청년 스터디카페(독서실) 이용권 지원', '#응시료&수강료 지원'],
  ['D-20', '청년 취업 아카데미', '#응시료&수강료 지원'],
  ['모집 중', '휘경마을 두레주택 추가입주자 모집', '#청년 주거지원', '주거'],
  ['D-DAY', '청년마음건강지원사업 이용자 모집', '#심리상담', '복지문화'],
  ['모집 중', '미래내일 일경험 인턴 모집', '#인턴십&연수&공고'],
  ['모집 중', 'K-스타트업 창업 지원', '#창업 자금 지원'],
  ['마감 D-256', '국민내일배움카드', '#응시료&수강료 지원', '교육', '국민 누구나', '최대 5년간 500만원'],
];
const recommended = [0, 1, 3, 4];
const nav = [['홈', 'home'], ['둘러보기', 'explore'], ['아카이빙', 'archive'], ['캘린더', 'calendar'], ['마이페이지', 'profile']];
const matchingDuration = 2500;
const exploreArrivalDelay = 600;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasAnswer(answers, key) {
  const value = answers[key];
  if (key === 'region') return Boolean(value?.district);
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

function Icon({ name, ...props }) {
  return <Asset name={`cur-${name}`} {...props} />;
}

function CurFooter({ onBack, onNext, disabled, children = '다음', skip }) {
  return <footer className="cur-actions">
    <div className={onBack ? 'grid grid-cols-2 gap-2' : ''}>
      {onBack && <button type="button" className="h-11 rounded-lg bg-[#f3f3f3] text-sm font-bold text-[#74777f] disabled:text-[#a9abb4]" disabled={onBack === true} onClick={onBack === true ? undefined : onBack}>이전</button>}
      <Primary disabled={disabled} onClick={onNext}>{children}</Primary>
    </div>
    {skip && <button className="mt-1 h-10 w-full text-sm font-semibold text-[#919090]" onClick={skip}>건너뛰기</button>}
  </footer>;
}

function Chips({ rows, selected = [], onSelect, removeIcon }) {
  return <div className="flex flex-col gap-3">{rows.map(row => <div className="flex flex-wrap gap-[10px]" key={row[0]}>{row.map(label => {
    const active = selected.includes(label);
    return <button key={label} type="button" aria-pressed={active} onClick={() => onSelect(label)} className={`cur-chip ${active ? 'cur-chip-selected' : ''}`}>{label}{active && removeIcon && <Icon name="chip-close" className="-mr-1" />}</button>;
  })}</div>)}</div>;
}

function RegionPicker({ value, onSelect, onBack }) {
  const [province, setProvince] = useState(value?.province || '서울시');
  return <>
    <Header onBack={onBack} />
    <div className="grid min-h-0 flex-1 grid-cols-[minmax(105px,38.9%)_1fr]" data-node-id="4002:53530">
      <div className="border-r border-[#f3f3f3]">{['서울시', '경기도'].map(city => <button type="button" key={city} aria-pressed={province === city} className={`block h-[60px] w-full border-b border-[#f3f3f3] px-4 text-left text-base ${province === city ? 'bg-[#f4f9ff] font-semibold text-brand' : 'text-[#747474]'}`} onClick={() => setProvince(city)}>{city}</button>)}</div>
      <div key={province} className="overflow-y-auto" aria-label={`${province} 시·군·구`}>{(province === '서울시' ? seoul : gyeonggi).map(district => <button type="button" key={district} className={`block h-10 w-full border-b border-[#f3f3f3] px-4 text-left text-sm ${value?.district === district ? 'bg-[#f4f9ff] font-semibold text-brand' : 'text-[#747474]'}`} onClick={() => onSelect({ province, district })}>{district}</button>)}</div>
    </div>
  </>;
}

const confettiEasing = 'cubic-bezier(0.2, 0.7, 0.3, 1)';
const cannonDuration = 800;
const burstEnd = 1450;
const confettiDuration = 2000;

function SuccessArtwork({ playBurst }) {
  const artwork = useRef(null);

  useLayoutEffect(() => {
    if (!playBurst || prefersReducedMotion()) return;
    const svg = artwork.current.querySelector('svg');
    const mouth = svg.querySelector('[id="vector_4"]');
    const cannon = svg.querySelector('[id="vector_2"]');
    const particles = [...svg.querySelectorAll('[id="image_archive"] > path')];
    const originX = mouth.cx.baseVal.value;
    const originY = mouth.cy.baseVal.value;

    const animations = [cannon.animate([
      { transform: 'scale(1) rotate(0deg)', offset: 0, easing: confettiEasing },
      { transform: 'scale(.9) rotate(5deg)', offset: 120 / cannonDuration, easing: confettiEasing },
      { transform: 'scale(1.05) rotate(-5deg)', offset: 400 / cannonDuration, easing: confettiEasing },
      { transform: 'scale(1) rotate(0deg)', offset: 1 },
    ], { duration: cannonDuration })];

    particles.forEach((particle, index) => {
      const { x, y, width, height } = particle.getBBox();
      const dx = originX - (x + width / 2);
      const dy = originY - (y + height / 2);
      const rotation = (index % 2 ? 1 : -1) * (10 + index * 2);
      const delay = 120 + index * 12;
      const overshoot = 4 + index % 3;
      const distance = Math.hypot(dx, dy) || 1;

      animations.push(particle.animate([
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(${rotation}deg) scale(.15)`, offset: 0, easing: confettiEasing },
        { opacity: 1, transform: `translate(${-dx / distance * overshoot}px, ${-dy / distance * overshoot}px) rotate(${-rotation / 4}deg) scale(1)`, offset: (burstEnd - delay) / (confettiDuration - delay), easing: confettiEasing },
        { opacity: 1, transform: 'none', offset: 1 },
      ], { duration: confettiDuration - delay, delay, fill: 'backwards' }));
    });

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function cancelAnimations() { animations.forEach(animation => animation.cancel()); }
    function handlePreference(event) { if (event.matches) cancelAnimations(); }
    preference.addEventListener('change', handlePreference);
    return () => {
      preference.removeEventListener('change', handlePreference);
      cancelAnimations();
    };
  }, [playBurst]);

  return <div
    className="cur-success-art"
    ref={artwork}
    style={{
      position: 'absolute',
      top: 'calc(50% + 9px)',
      left: '50%',
      width: 290,
      maxWidth: '100%',
      overflow: 'hidden',
      transform: 'translate(-50%, -50%) scale(var(--graphic-scale, 1))',
    }}
    dangerouslySetInnerHTML={{ __html: successArtwork }}
  />;
}

function CurationGraphic({ kind, playBurst }) {
  const success = kind === 'success';
  return <div className={`cur-graphic cur-graphic-${kind}`} aria-hidden="true">
    {success ? <>
      <Icon name="success-bg" />
      <SuccessArtwork playBurst={playBurst} />
    </> : <div className="cur-rings">
      {['ring-a', 'ring-b', 'ring-c'].map(icon => <Icon key={icon} name={icon} />)}
    </div>}
  </div>;
}

export default function Curation({ userName, onExit }) {
  const [page, setPage] = useState(0);
  const hasLeftSuccess = useRef(false);
  const [previousPage, setPreviousPage] = useState(0);
  const [regionOpen, setRegionOpen] = useState(false);
  const [answers, setAnswers] = useState({ conditions: [], keywords: [] });
  const [editing, setEditing] = useState(false);
  const [openOnArrival, setOpenOnArrival] = useState(false);
  const [startedFromHome, setStartedFromHome] = useState(false);
  const [limitMessage, setLimitMessage] = useState(false);
  const displayName = userName.trim() || '쏘아';
  const question = questions[page - 1];
  const canContinue = question ? hasAnswer(answers, question.key) : page !== 7 || questions.every(({ key }) => hasAnswer(answers, key));

  function go(next) {
    if (page === 9) hasLeftSuccess.current = true;
    setPreviousPage(page);
    setPage(next);
    setLimitMessage(false);
  }

  useEffect(() => {
    if (page !== 8) return;
    const timer = setTimeout(() => {
      setPreviousPage(page);
      setPage(page + 1);
    }, matchingDuration);
    return () => clearTimeout(timer);
  }, [page]);

  function explore(open) {
    setOpenOnArrival(open);
    go(10);
  }

  function select(key, value) {
    setAnswers(current => ({ ...current, [key]: value }));
  }

  function toggle(key, value) {
    const selected = answers[key];
    if (selected.includes(value)) select(key, selected.filter(item => item !== value));
    else if (key !== 'keywords' || selected.length < 5) select(key, [...selected, value]);
    else { setLimitMessage(true); return; }
    setLimitMessage(false);
  }

  function toggleCondition(value) {
    if (value === noAdditionalConditions) {
      select('conditions', answers.conditions.includes(value) ? [] : [value]);
    } else if (answers.conditions.includes(noAdditionalConditions)) {
      select('conditions', [value]);
    } else {
      toggle('conditions', value);
    }
  }

  function back() {
    if (regionOpen) return setRegionOpen(false);
    if (editing) { setEditing(false); return go(7); }
    if (page === 0) return onExit();
    if (page === 1 && startedFromHome) return go(10);
    return go(page === 9 ? 7 : page - 1);
  }

  function next() {
    if (!canContinue) return;
    if (editing) { setEditing(false); return go(7); }
    return go(page + 1);
  }

  if (page === 10) return <Explore
    displayName={displayName}
    answers={answers}
    autoOpen={openOnArrival}
    onStartCuration={openOnArrival ? undefined : () => { setStartedFromHome(true); go(1); }}
  />;
  if (regionOpen) return <div className="scene-motion scene-forward cur-question-scene"><RegionPicker value={answers.region} onBack={back} onSelect={value => { select('region', value); setRegionOpen(false); }} /></div>;

  const shortRegion = page === 1 && !answers.region;
  const review = page === 7;
  const loading = page === 8;
  const success = page === 9;
  const intro = page === 0;
  const frames = ['53673', shortRegion ? '53504' : '53517', '55474', '55497', '55517', '53630', answers.keywords.length ? '55631' : '55540', '55722', '53661', '55445'];

  return <div key={page} className={`scene-motion cur-question-scene ${success ? '' : page < previousPage ? 'scene-back' : 'scene-forward'}`} data-node-id={`4002:${frames[page]}`}>
    <Header onBack={back} />
    {(intro || loading || success) ? <>
      <div className="cur-feature">
        {loading && <p className="cur-indicator">잠시만 기다려주세요</p>}
        <div className={success ? 'cur-success-title' : 'cur-feature-title'}>
          {intro && <h1>{displayName}님에게 맞는 지원 사업 탐색을<br />위한 질문을 해볼게요!</h1>}
          {loading && <h1>{displayName}님과 맞는 지원 사업을<br />찾고있어요</h1>}
          {success && <><h1>{recommended.length}건 찾기 성공!</h1><p>이제부터 {displayName}님께 맞춤화된<br />지원 사업 리스트를 받아 보실 수 있어요</p></>}
        </div>
        <CurationGraphic kind={success ? 'success' : loading ? 'loading' : 'intro'} playBurst={!hasLeftSuccess.current} />
        {loading && <p className="sr-only" role="status">맞춤 지원 사업을 찾고 있어요</p>}
      </div>
      {intro && <CurFooter onNext={next} skip={() => { setStartedFromHome(false); explore(false); }}>계속하기</CurFooter>}
      {success && <CurFooter onNext={() => explore(true)}>지금 사업 확인하러 가기</CurFooter>}
    </> : <>
      <div className={`cur-scroll ${shortRegion ? 'cur-region-start' : ''}`}>
        <div className="cur-indicator" aria-label={question ? `질문 ${page} / 6` : undefined}>{review ? '언제든 수정할 수 있으니 걱정하지 마세요' : <><b>{page}/6</b>{question.hint && <span>{question.hint}</span>}</>}</div>
        <h1 className="cur-title">{review ? '입력하신 내용들을 확인해주세요!' : question.title}</h1>
        {question?.description && <p className="cur-description">{question.description}</p>}
        {page === 1 && <button type="button" className={`cur-select ${answers.region ? 'font-semibold text-brand' : ''}`} onClick={() => setRegionOpen(true)}>{answers.region?.district || '선택'}<Icon name="down" className={answers.region ? 'cur-blue-arrow' : ''} /></button>}
        {question?.rows && <div className="cur-options"><Chips rows={question.rows} selected={page === 4 ? answers.conditions : [answers[question.key]]} removeIcon={page === 2} onSelect={page === 4 ? toggleCondition : label => select(question.key, answers[question.key] === label ? undefined : label)} /></div>}
        {page === 5 && <div className="mt-6 flex flex-col gap-[25px]" role="group" aria-label="월 소득">{question.options.map(label => <button type="button" key={label} aria-pressed={answers.income === label} className={`h-10 rounded px-2 text-left ${answers.income === label ? 'font-semibold text-brand' : 'font-medium text-[#555]'}`} onClick={() => select('income', label)}>{label}</button>)}</div>}
        {page === 6 && <div className="cur-keywords">{categories.map(category => <section key={category.icon}>
          <h2 className="flex h-6 items-center gap-2 text-sm font-semibold"><span className="grid size-6 place-items-center"><Icon name={`${category.icon}-sm`} /></span>{category.label}</h2>
          <div className="mt-5"><Chips rows={category.rows} selected={answers.keywords} onSelect={value => toggle('keywords', value)} removeIcon /></div>
        </section>)}</div>}
        {review && <div className="cur-review">{questions.map(({ key, label }, index) => {
          const value = key === 'region' && answers.region ? `${answers.region.province} ${answers.region.district}` : answers[key];
          const values = Array.isArray(value) ? value : [value];
          return <section key={key}><h2>{label}</h2><div className="flex flex-wrap gap-2">{(values.filter(Boolean).length ? values : ['선택 안 함']).map(item => <button type="button" key={item || label} aria-label={`${label} 수정: ${item || '선택 안 함'}`} className="cur-chip cur-chip-selected" onClick={() => { setEditing(true); go(index + 1); }}>{item}<Icon name="chip-arrow" /></button>)}</div></section>;
        })}</div>}
      </div>
      {limitMessage && <p role="status" className="cur-limit notice-motion">관심 키워드는 최대 5개까지 선택할 수 있어요.</p>}
      <CurFooter onBack={page === 1 && !editing && !startedFromHome ? true : back} onNext={next} disabled={!canContinue}>{editing ? '수정 완료' : '다음'}</CurFooter>
    </>}
  </div>;
}

function ProgramList({ ids, saved, onBookmark, onProgram, selected, onSelect, compact = false, sheet = false }) {
  return <ul className={sheet ? 'cur-programs cur-sheet-programs' : 'cur-programs'}>{ids.map(id => {
    const [status, title, keywords, category = '일자리'] = programs[id];
    const checked = selected?.includes(id);
    return <li key={id} className={checked ? 'bg-[#fafafa]' : undefined}>
      {onSelect && <button type="button" aria-label={`${title} 선택`} aria-pressed={checked} className="grid size-6 shrink-0 place-items-center" onClick={() => onSelect(id)}><Asset name={checked ? 'nav-edit-checked' : 'nav-edit-empty'} /></button>}
      <div className="min-w-0 flex-1">
        <div className="flex h-4 items-center gap-1.5 text-xs font-semibold text-[#ba1a15]"><span className={`cur-badge ${status === 'D-DAY' ? 'badge-red' : status === '상시모집' ? 'badge-green' : status === '사업종료' ? 'badge-gray' : 'badge-blue'}`}>{status}</span>{status === 'D-DAY' && '신청 마감일'}</div>
        <h3 className="mt-1 text-[16px] leading-[21px] font-medium">{onProgram || onSelect ? <button type="button" className="text-left" onClick={() => onProgram ? onProgram(id) : onSelect(id)}>{title}</button> : title}</h3>
        {!compact && <p className="mt-0.5 text-[11px] leading-4 text-[#74777f]">{category} | {keywords}</p>}
      </div>
      {onBookmark && <button type="button" aria-pressed={saved.includes(id)} aria-label={`${title} 저장`} className="grid size-8 shrink-0 place-items-center rounded" onClick={() => onBookmark(id)}><BookmarkIcon saved={saved.includes(id)} /></button>}
    </li>;
  })}</ul>;
}

function MatchSheet({ displayName, answers, saved, onBookmark, onProgram, onClose }) {
  const dialog = useRef(null);
  const startY = useRef(null);
  const tags = [answers.region && answers.region.district, answers.school, ...answers.keywords, answers.job].filter(Boolean);
  useEffect(() => {
    const sheet = dialog.current;
    sheet.showModal();
    return () => sheet.close();
  }, []);

  return <>
    <div className="cur-sheet-shade" aria-hidden="true" />
    <dialog ref={dialog} className="cur-sheet" aria-labelledby="cur-sheet-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientY < bounds.top || event.clientY > bounds.bottom || event.clientX < bounds.left || event.clientX > bounds.right) onClose();
    }}>
      <button type="button" autoFocus aria-label="추천 공고 닫기" className="cur-grip" onClick={onClose} onPointerDown={event => {
        startY.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
      }} onPointerUp={event => { if (startY.current !== null && event.clientY - startY.current > 40) onClose(); startY.current = null; }} onPointerCancel={() => { startY.current = null; }}><span /></button>
      <h2 id="cur-sheet-title" className="mx-4 mt-9 text-base leading-6 font-bold text-[#44474e]">{displayName}님의 정보와 맞는 공고 {recommended.length}건</h2>
      <div className="cur-sheet-tags" aria-label="선택한 추천 조건">{(tags.length ? tags : ['맞춤 지원 사업']).map(tag => <span key={tag} className="cur-chip">{tag}</span>)}</div>
      <div className="cur-sheet-list"><Icon name="line-sheet" className="cur-section-line" /><ProgramList ids={recommended} saved={saved} onBookmark={onBookmark} onProgram={onProgram} sheet /></div>
    </dialog>
  </>;
}

function Explore({ displayName, answers, autoOpen, onStartCuration }) {
  const [sheet, setSheet] = useState(false);
  const [pendingSheet, setPendingSheet] = useState(autoOpen);
  const [saved, setSaved] = useState([0,4,3]);
  const [completed, setCompleted] = useState([]);
  const [detail, setDetail] = useState(null);
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [tab, setTab] = useState(onStartCuration ? '홈' : '둘러보기');
  const previousTab = useRef(tab);
  const tabContent = useRef(null);
  const reopen = useRef(null);
  const normal = tab === '둘러보기';
  const popular = [0, 1, 2];
  const ids = (category || search ? programs.map((_, id) => id) : popular).filter(id => (!category || (programs[id][3] || '일자리') === category) && programs[id][1].includes(search.trim()));
  useEffect(() => {
    if (!pendingSheet) return;
    const timer = setTimeout(() => { setSheet(true); setPendingSheet(false); }, prefersReducedMotion() ? 0 : exploreArrivalDelay);
    return () => clearTimeout(timer);
  }, [pendingSheet]);

  useLayoutEffect(() => {
    if (previousTab.current === tab) return;
    previousTab.current = tab;
    if (prefersReducedMotion()) return;
    const animation = tabContent.current?.animate(
      [{ transform: 'translateY(16px)', opacity: 0.78 }, { transform: 'translateY(0)', opacity: 1 }],
      { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
    return () => animation?.cancel();
  }, [tab]);

  function toggleBookmark(id) { setSaved(values => values.includes(id) ? values.filter(value => value !== id) : [...values, id]); }
  function openSheet() { setPendingSheet(false); setSheet(true); }
  function closeSheet() { setSheet(false); requestAnimationFrame(() => reopen.current?.focus({ preventScroll: true })); }
  function selectTab(label) { setPendingSheet(false); setSearch(''); setSearching(false); setCategory(''); setTab(label); }
  function openProgram(id) { setPendingSheet(false); setDetail(id); }
  function openExplore(filter = '') { selectTab('둘러보기'); setCategory(filter); }
  function openMatches() { openExplore(); openSheet(); }
  return <><div className={`scene-motion scene-forward cur-explore ${autoOpen ? 'cur-explore-arrival' : ''}`} style={detail !== null ? { display: 'none' } : undefined} data-node-id={normal ? (sheet ? '4029:77095' : '4002:57097') : undefined}>
    <div ref={tabContent} className="cur-tab-content">
    {tab === '홈' && <HomeScreen onStartCuration={onStartCuration} onArchive={() => selectTab('아카이빙')} onCalendar={() => selectTab('캘린더')} onExplore={openExplore} onMatch={onStartCuration || openMatches} onProgram={openProgram} />}
    {tab === '아카이빙' && <ArchiveScreen saved={saved} programs={programs} completed={completed} onDelete={selected => { setSaved(values => values.filter(id => !selected.includes(id))); setCompleted(values => values.filter(id => !selected.includes(id))); }} onComplete={selected => setCompleted(values => [...new Set([...values,...selected])])} onProgram={openProgram} renderList={(list,onProgram,selected,onSelect) => <ProgramList ids={list} saved={saved} onProgram={onProgram} selected={selected} onSelect={onSelect} compact />} />}
    <div className={`min-h-0 flex-1 flex-col ${tab === '캘린더' ? 'flex' : 'hidden'}`}>
      <CalendarScreen onProgram={openProgram} programs={programs} />
    </div>
    {normal && <>
    <header className="flex h-14 shrink-0 items-center gap-2 px-4 text-[#44474e]">
      <h1 className="flex-1 text-xl font-semibold">{tab}</h1>
      {normal && <button type="button" className="grid size-10 place-items-center rounded-lg" aria-label={searching ? '검색 닫기' : '공고 검색'} onClick={() => { setSearching(value => !value); setSearch(''); }}><Icon name="search" /></button>}
    </header>
    <div className="cur-explore-scroll">
      {searching && <input autoFocus value={search} onChange={event => setSearch(event.target.value)} aria-label="공고 검색어" placeholder="지원 사업을 검색해보세요" className="mb-3 h-10 w-full rounded-lg border border-[#e0e2ec] px-3 text-sm" />}
      {normal && <>
        <h2 className="cur-explore-heading">지원 사업 카테고리</h2>
        <div className="mt-5 grid grid-cols-4 gap-2">
          {[categories[1], categories[0], categories[2], categories[3]].map(({ label, icon }) => <button type="button" key={icon} aria-pressed={label === category} className="flex min-w-0 flex-col items-center gap-1 text-xs font-semibold text-[#74777f]" onClick={() => setCategory(category === label ? '' : label)}><span className={`grid aspect-square w-full max-w-[68px] place-items-center rounded-lg ${category === label ? 'bg-[#e6f1ff]' : 'bg-[#f7f6f6]'}`}><Icon name={icon} /></span>{label}</button>)}
        </div>
        <Icon name="line-main" className="cur-section-line mt-2.5" />
        <h2 className="cur-explore-heading mt-5">{category ? `${category} 지원 사업` : '인기 지원 사업'}</h2>
        <button className="mt-6 flex h-[46px] w-full items-center gap-2 rounded-lg bg-[#fafafa] px-4 text-left text-sm font-semibold text-[#44474e]" onClick={openSheet}><Icon name="file" /><span className="flex-1">키워드로 지원 사업 모아보기</span><Icon name="right" /></button>
      </>}
      {ids.length ? <ProgramList ids={ids} saved={saved} onBookmark={toggleBookmark} onProgram={openProgram} /> : <p className="mt-14 text-center text-sm text-[#74777f]">조건에 맞는 예시 공고가 없어요.</p>}
    </div>
    <button type="button" ref={reopen} className="cur-fab" aria-haspopup="dialog" onClick={openSheet}><Icon name="plane" />나에게 맞는 공고 <strong className="text-[#0062bd]">{recommended.length}건</strong></button></>}
    </div>
    <nav aria-label="하단 메뉴" className="cur-navbar">
      <Icon name="nav-line" className="absolute top-0 left-1/2 -translate-x-1/2" />
      {nav.map(([label, icon]) => {
        const active = label === tab;
        const exploreMask = `url(${import.meta.env.BASE_URL}assets/cur-nav-explore.svg) center / 24px 24px no-repeat`;
        return <button type="button" key={icon} aria-current={active ? 'page' : undefined} disabled={label === '마이페이지'} className={`flex flex-col items-center justify-center gap-1 text-[10px] ${active ? 'font-bold text-[#1a1b1f]' : 'text-[#919090]'}`} onClick={() => selectTab(label)}>
          <span className="grid size-6 place-items-center" aria-hidden="true">
            {icon === 'explore' ? <span className={`size-6 ${active ? 'bg-[#44474e]' : 'bg-[#e0e2ec]'}`} style={{ mask: exploreMask, WebkitMask: exploreMask }} /> : active && ['calendar', 'archive'].includes(icon) ? <Asset name={`nav-${icon}-active`} /> : <Icon name={`nav-${icon}`} className={active && icon === 'home' ? 'nav-home-active' : ''} />}
          </span>
          {label}
        </button>;
      })}
    </nav>
    {sheet && detail === null && <MatchSheet displayName={displayName} answers={answers} saved={saved} onBookmark={toggleBookmark} onProgram={openProgram} onClose={closeSheet} />}
  </div>{detail !== null && <DetailScreen key={detail} program={programs[detail]} isSaved={saved.includes(detail)} onSave={() => toggleBookmark(detail)} onBack={() => setDetail(null)} />}</>;
}
