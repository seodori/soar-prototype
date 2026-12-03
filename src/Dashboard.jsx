import { useEffect, useState } from 'react';
import { Asset, BookmarkIcon, Dialog, Primary } from './Shared';
import './dashboard.css';

const img = (name, className = '') => <Asset name={`nav-${name}`} className={className} />;
const png = (name, className = '') => <img className={className} alt="" draggable="false" src={`${import.meta.env.BASE_URL}assets/nav-${name}.png`} />;

export function DashboardHeader({ title, onBack, action }) {
  return <header className="shrink-0"><div className={`flex h-14 items-center gap-2 text-[#44474e] ${onBack ? 'px-2' : 'px-4'}`}>
    {onBack && <button type="button" aria-label="뒤로 가기" className="grid size-10 place-items-center rounded-lg" onClick={onBack}><Asset name="back" className="rotate-90" /></button>}
    <h1 className="flex-1 text-xl font-semibold">{title}</h1>{action}
  </div></header>;
}

const skipAsset = file => `${import.meta.env.BASE_URL}assets/home-skip-${file}`;

function HomeCurationBanner({ onStart, onDismiss }) {
  return <section className="relative mx-4 mt-4 mb-6 h-[310px] rounded-xl bg-[#f2f4f6]" data-node-id="1462:22167" aria-label="맞춤 지원 사업">
    <div className="absolute right-[16.2px] top-[38.5px] h-[170px] w-[212px]" aria-hidden="true">
      <div className="absolute inset-[10.06%_16.03%_0_11.95%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={skipAsset('d267a.svg')} />
      </div>
      <div className="contents inset-[17.28%_38.2%_17.99%_19.39%]">
        <div className="absolute aspect-[89.91821069245779/110.03653777615702] flex items-center justify-center left-[19.39%] right-[38.2%] top-[29.38px] [container-type:size]">
          <div className="flex-none rotate-[-0.92deg]" style={{ height: 'hypot(1.93419cqw, 98.7169cqh)', width: 'hypot(98.0658cqw, -1.28306cqh)' }}>
            <div className="relative size-full">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={skipAsset('65066.png')} />
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[20.35%_53.72%_56.96%_19.59%] items-center justify-center [container-type:size]">
          <div className="flex-none rotate-[-0.92deg]" style={{ height: 'hypot(1.06604cqw, 97.6762cqh)', width: 'hypot(98.934cqw, -2.32379cqh)' }}>
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={skipAsset('9e2ba.svg')} />
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[35.62%_41.8%_32.03%_45.24%] items-center justify-center [container-type:size]">
          <div className="flex-none rotate-[-0.92deg]" style={{ height: 'hypot(3.18215cqw, 99.2261cqh)', width: 'hypot(96.8178cqw, -0.773921cqh)' }}>
            <div className="relative size-full">
              <div className="absolute inset-[-2.97%_-6.09%]">
                <img alt="" className="block max-w-none size-full" src={skipAsset('1bda3.svg')} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[20.45%_41.57%_18.95%_20.66%] items-center justify-center [container-type:size]">
          <div className="flex-none rotate-[-0.92deg]" style={{ height: 'hypot(2.03521cqw, 98.7811cqh)', width: 'hypot(97.9648cqw, -1.21891cqh)' }}>
            <div className="relative size-full">
              <div className="absolute inset-[-0.43%_-0.56%_-0.34%_-0.28%]">
                <img alt="" className="block max-w-none size-full" src={skipAsset('8ccf6.svg')} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="contents inset-[48.65%_77%_22.45%_0]">
        <div className="absolute bg-[#d4ebff] inset-[48.65%_77%_22.45%_0] rounded-[4.578px] shadow-[0.861px_1.722px_1.722px_0px_rgba(0,0,0,0.15)]" />
        <div className="absolute bg-white inset-[55.78%_89.87%_25.88%_2.84%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[56.29%_79.73%_42.18%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[58.84%_79.73%_39.63%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[61.39%_82.57%_37.09%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[63.93%_80.95%_34.54%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[66.48%_79.73%_31.99%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#a6ceff] inset-[69.03%_83.79%_29.44%_10.94%] rounded-[1.722px]" />
        <div className="absolute bg-[#9b9b9b] inset-[51.71%_79.33%_45.23%_2.43%] rounded-[1.722px]" />
      </div>
      <div className="absolute inset-[0_22.89%_66%_52.76%]">
        <div className="absolute inset-[0_-5.01%_-5.96%_-1.67%]">
          <img alt="" className="block max-w-none size-full" src={skipAsset('3e7cf.svg')} />
        </div>
      </div>
      <div className="absolute aspect-[662/426] left-[55.79%] right-0 top-[72.36px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={skipAsset('2ffca.png')} />
      </div>
    </div>
    <button type="button" aria-label="맞춤 지원 사업 안내 닫기" className="absolute top-2 right-[5px] grid size-10 place-items-center rounded-lg" onClick={onDismiss}>
      <img alt="" src={skipAsset('beeae.svg')} />
    </button>
    <h1 className="absolute top-[195px] inset-x-[18px] flex flex-col gap-1 text-lg leading-[normal] font-semibold text-[#46464a]">
      <span>SOAR와 함께</span>
      <span>적합한 지원 사업을 찾아볼까요?</span>
    </h1>
    <div className="absolute inset-x-3 top-[257px]">
      <Primary style={{ height: 41, fontWeight: 600 }} onClick={onStart}>지원 사업 찾아보기</Primary>
    </div>
  </section>;
}

export function HomeScreen({ onArchive, onCalendar, onExplore, onMatch, onProgram, onStartCuration }) {
  const homePrograms = [[5, '휘경마을 두레주택 추가입주자 모집'], [6, '청년마음건강지원사업 이용자 모집'], [4, '청년 취업아카데미'], [7, '미래내일 일경험 인턴 모집'], [0, '청년 어학·자격시험 응시료 지원 사업']];
  const [banner, setBanner] = useState(0);
  const banners = [['2025년', '청년 정책이 새로워졌어요!', '청년 정책 바로가기'], ['놓치기 쉬운 지원 사업', '마감 일정을 한눈에 확인해요', '캘린더 열기'], ['나에게 맞는 지원 사업', '저장한 공고를 다시 확인해요', '아카이빙 열기']];
  const [showPrompt, setShowPrompt] = useState(true);
  return <div className="dashboard-scroll home-content" data-node-id={onStartCuration ? '4002:54161' : '4002:54357'}>
    {onStartCuration ? (showPrompt ? <HomeCurationBanner onStart={onStartCuration} onDismiss={() => setShowPrompt(false)} /> : <div className="h-8" />) : <>
      <h1 className="px-5 pt-10 text-2xl leading-[1.4] font-bold">신청하신<br />지원 사업 결과가 나왔어요!</h1>
      <div className="home-quick"><button onClick={onCalendar}>{img('home-notice')}지원 결과 <b className="text-brand">2</b></button><button onClick={onCalendar}>{img('home-progress')}신청 진행 현황</button><button onClick={onArchive}>{img('home-bookmark')}저장한 사업</button></div>
    </>}
    <div className="home-banner-track" onTouchStart={event => { event.currentTarget.dataset.touchX = event.touches[0].clientX; }} onTouchEnd={event => { const dx = event.changedTouches[0].clientX - Number(event.currentTarget.dataset.touchX); if (Math.abs(dx) > 35) setBanner((banner + (dx < 0 ? 1 : 2)) % 3); }}>
      <div className="home-banner">
        <button className="home-banner-copy" onClick={[() => onExplore(), onCalendar, onArchive][banner]}><span>{banners[banner][0]}</span><strong>{banners[banner][1]}</strong><span className="home-banner-link">{banners[banner][2]}<span className="home-banner-arrow">{img('home-handle')}</span></span></button>
        {banner === 0 ? <>{png('briefcase','home-banner-book')}{img('home-glass','home-banner-book-cover')}</> : img(banner === 1 ? 'home-calendar' : 'home-folder','home-banner-alt-art')}
        <button aria-label="다음 배너" className="home-banner-index" onClick={() => setBanner((banner + 1) % banners.length)}>{banner + 1}<span>/{banners.length}</span></button>
      </div>
    </div>
    <div className="home-tiles">
      <button onClick={onMatch} className="home-tile home-tile-main"><span>나에게 맞는<br />지원 사업 알아보기</span>{img('home-back','home-find-document')}{img('home-paper','home-find-magnifier')}</button>
      <button onClick={onArchive} className="home-tile bg-[#e2eaf9]"><span>저장한<br />지원 사업</span>{img('home-folder','home-tile-icon')}</button>
      <button onClick={onCalendar} className="home-tile bg-[#f9e8e2]"><span>마감 임박<br />지원 사업</span>{img('home-calendar','home-tile-icon')}</button>
    </div>
    <div className="home-categories">{[['주거','home'], ['일자리','work'], ['교육','education'], ['복지문화','culture']].map(([label,icon]) => <button key={label} onClick={() => onExplore(label)}><span className="grid aspect-square w-full max-w-[68px] place-items-center rounded-lg bg-[#f9f8f8]"><Asset name={`cur-${icon}`} /></span>{label}</button>)}</div>
    <button className="home-startup" onClick={() => onProgram(8)}><span><strong>K-스타트업 창업 지원</strong><small>지금 확인하기</small></span>{png('book','home-startup-art')}</button>
    <h2 className="home-section-title"><span className="text-brand">20대</span> 인기 지원 사업</h2>
    <div className="home-popular">{['#e8f1ff', '#fff0c9'].map(bg => <button key={bg} style={{background:bg}} onClick={() => onProgram(1)}><small>서울특별시 강남구</small><strong>강남 청년 일자리<br />CATCH 프로젝트</strong><small>일자리 | 창업컨설팅</small></button>)}</div>
    <h2 className="home-section-title">실시간 인기 지원 사업</h2>
    <div className="home-realtime">{homePrograms.map(([id,title], i) => <button key={id} onClick={() => onProgram(id)}><span>{png(`logo-${i}`)}</span><strong>{title}</strong>{img(i === 0 ? 'home-arrow-alt' : 'home-arrow')}</button>)}</div>
    <button className="home-promo" onClick={() => onProgram(8)}>K-스타트업 포털에서<br />창업 정보를 받아보세요{png('startup','home-promo-art')}</button>
    <button className="home-guide" onClick={() => onExplore()}><small>NEW</small> 새롭게 탄생한 SOAR 사용법 알아보기{img('home-arrow')}</button>
  </div>;
}

export function ArchiveScreen({ saved, programs, completed, onDelete, onComplete, onProgram, renderList }) {
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState('전체');
  const visible = saved.filter(id => filter === '전체' || (filter === '신청 완료' ? completed.includes(id) : programs[id][2].includes(filter)));
  const allSelected = visible.length > 0 && visible.every(id => selected.includes(id));
  function endEdit() { setEditing(false); setSelected([]); }
  return <>
    <DashboardHeader title={editing ? '편집' : '아카이빙'} onBack={editing ? endEdit : undefined} action={editing ? null : <button className="px-2 py-2 text-base font-semibold" onClick={() => { setFilterOpen(false); setEditing(true); }}>편집</button>} />
    <div className={`dashboard-scroll ${editing ? 'archive-edits' : 'archive-content'}`} data-node-id={editing ? '4002:56158' : '4002:55760'}>
      {!editing ? <>
        <button className="archive-banner" onClick={() => setFilter(filter === '신청 완료' ? '전체' : '신청 완료')}><span>신청 완료한 지원 사업</span><strong>{saved.filter(id => completed.includes(id)).length}<span>/{saved.length}개</span></strong>{img('archive-art')}</button>
        <button className="archive-filter" aria-expanded={filterOpen} onClick={() => setFilterOpen(value => !value)}>{filter === '전체' ? '키워드 선택' : filter}{img('archive-arrow')}</button>
        {filterOpen && <div className="flex flex-wrap gap-2 pb-3">{['전체', '신청 완료', '응시료', '창업컨설팅'].map(keyword => <button className={`cur-chip ${keyword === filter ? 'cur-chip-selected' : ''}`} key={keyword} onClick={() => { setFilter(keyword); setFilterOpen(false); }}>{keyword}</button>)}</div>}
        {img('archive-line','cur-section-line')}
        {visible.length ? renderList(visible, onProgram) : <p className="dashboard-empty">{filter === '전체' ? '저장한 공고가 없어요.' : '선택한 조건에 맞는 공고가 없어요.'}</p>}
      </> : <>
        <div className="archive-edit-top"><span>전체 &gt; 북마크한 정책 ({visible.length})</span><button onClick={() => setSelected(allSelected ? [] : visible)}>{allSelected ? '선택 해제' : '전체 선택'}</button></div>
        {img('archive-line','cur-section-line')}
        {renderList(visible, null, selected, id => setSelected(values => values.includes(id) ? values.filter(value => value !== id) : [...values,id]))}
      </>}
    </div>
    {editing && <div className="archive-edit-actions"><button disabled={!selected.length} onClick={() => { onComplete(selected); endEdit(); }}>{img('edit-complete')}신청 완료</button><button disabled={!selected.length} onClick={() => { onDelete(selected); endEdit(); }}>{img('edit-delete')}삭제</button></div>}
  </>;
}

const mayEvents = {1:[1,2,3],7:[1,2],8:[1],11:[1,2,3],13:[1,2],15:[1,2],30:[1,2,3]};
const weekdays = ['일','월','화','수','목','금','토'];
const calendarDemo = {1:0,7:1,8:7,11:4,13:3,15:6,30:9};

export function CalendarScreen({ onBack, onProgram, programs }) {
  const [month, setMonth] = useState(() => new Date(2025,4,1));
  const [day, setDay] = useState(15);
  const [checked, setChecked] = useState({});
  const [notice, setNotice] = useState(null);
  const year = month.getFullYear();
  const m = month.getMonth();
  const demo = year === 2025 && m === 4;
  const program = demo ? calendarDemo[day] : undefined;
  const start = (month.getDay() + 6) % 7;
  const days = new Date(year, m+1, 0).getDate();
  const weekday = weekdays[new Date(year,m,day).getDay()];
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(null), 3200); return () => clearTimeout(timer); }, [notice]);
  function moveMonth(change) { setMonth(new Date(year, m + change, 1)); setDay(1); setNotice(null); }
  function goToday() { const today = new Date(); setMonth(new Date(today.getFullYear(),today.getMonth(),1)); setDay(today.getDate()); setNotice(null); }
  function toggle(key) { const next = !checked[key]; setChecked(values => ({ ...values, [key]: next })); setNotice(next ? { key } : null); }
  const status = [checked[`${day}-0`], checked[`${day}-1`]];
  const frame = notice ? (status[0] ? '53696' : '53709') : status[1] ? '53716' : status[0] ? '53703' : '53690';
  return <><DashboardHeader title="캘린더" onBack={onBack} />
    <div className="dashboard-scroll calendar-content" data-node-id={`4002:${frame}`}>
      <div className="calendar-shell"><div className="calendar-card">
        <div className="calendar-month"><button aria-label="이전 달" onClick={() => moveMonth(-1)}>{img('calendar-left')}</button><h2>{year}년 {m+1}월</h2><button aria-label="다음 달" onClick={() => moveMonth(1)}>{img('calendar-right')}</button><button onClick={goToday} className="calendar-today">{img('calendar-today')}오늘</button></div>
        <div className="calendar-grid"><div className="calendar-weekdays">{['월','화','수','목','금','토','일'].map(d => <span key={d}>{d}</span>)}</div><div className="calendar-days">
          {Array.from({length:start},(_,i)=><span key={`blank-${i}`} />)}
          {Array.from({length:days},(_,i)=>i+1).map(d=><button key={d} type="button" aria-label={`${m+1}월 ${d}일`} aria-pressed={day===d} onClick={() => { setDay(d); setNotice(null); }}><span>{d}</span><span className="calendar-dots">{demo && mayEvents[d]?.map((color,index)=><span key={index}>{img(color===2 && mayEvents[d].length===2 || color===3 ? 'calendar-red' : 'calendar-blue')}</span>)}</span></button>)}
        </div></div>
      </div></div>
      <section className="calendar-agenda"><h2>{day}일 {weekday}요일</h2><p>모든 일정은 마감일 기준으로 저장돼요</p>
        {program === undefined ? <p className="dashboard-empty">이 날짜에는 등록된 예시 일정이 없어요.</p> : ['신청 마감일','심사 발표일'].map((label,i) => <div className={`calendar-event ${i===0?'calendar-deadline':''}`} key={label}><button type="button" className={status[i]?'text-[#919090]':''} onClick={() => onProgram(program)}><small>{label}</small><strong>{programs[program][1]}</strong></button><button type="button" aria-pressed={Boolean(status[i])} aria-label={`${label} 완료 표시`} onClick={() => toggle(`${day}-${i}`)}>{img(status[i]?'calendar-checked':'calendar-empty')}</button></div>)}
      </section>
    </div>
    {notice && <div className="calendar-notice notice-motion" role="status">해당 지원 사업이 신청 완료 되었어요!<button type="button" onClick={() => { setChecked(values => ({ ...values, [notice.key]:false })); setNotice(null); }}>취소</button></div>}
  </>;
}

const detailTabs = ['지원내용','필요서류','상세정보','리뷰'];
const steps = [['신청 접수','25.01.01 ~ 25.12.31'],['심사 결과 발표','미정'],['이의신청 접수','미정'],['최종 선정 발표','25.12.31']];
const docs = [['신분증','정부24'],['개인정보 수집·이용에 관한 동의서','서울특별시 강북구청'],['직업능력개발계좌 발급 신청서','정부24'],['기타 지원 대상별 입증 서류','서울특별시 강북구청']];

export function DetailScreen({ program, isSaved, onSave, onBack }) {
  const [tab,setTab] = useState(0);
  const [notice,setNotice] = useState('');
  const [more,setMore] = useState(false);
  const [comment,setComment] = useState('');
  const [comments,setComments] = useState([]);
  function navigate(index) { setTab(index); document.getElementById(`dashboard-detail-${index}`)?.scrollIntoView({block:'start'}); }
  return <div className="scene-motion scene-forward" data-node-id={tab === 0 ? '4002:53963' : '4002:53843'}>
    <DashboardHeader title="지원 사업 정보" onBack={onBack} action={<button aria-label="공고 공유" className="grid size-10 place-items-center" onClick={() => setNotice('공고 공유')}>{img('detail-share')}</button>} />
    <div className="dashboard-scroll detail-content">
      {img('detail-line','detail-top-line')}
      <div className="detail-heading"><div className="text-sm font-bold text-[#032954]">{program[0]==='D-DAY'?'신청 마감일':program[0]}</div><h2>{program[1]}</h2><div className="flex flex-wrap gap-1.5"><span className="cur-chip cur-chip-selected">{program[3]||'일자리'}</span><span className="cur-chip">{program[2]}</span></div></div>
      <dl className="detail-summary"><div><dt>지원대상</dt><dd>{program[4] || '청년 지원 사업 대상자'}</dd></div><div><dt>지원혜택</dt><dd>{program[5] || '공고별 지원 혜택 제공'}</dd></div><div><dt>신청기간</dt><dd>25.01.01(수) ~ 25.12.31(수)</dd></div></dl>
      <div className="detail-actions"><button onClick={() => navigate(3)}>{img('detail-comment')}23</button>{img('detail-vline')}<button onClick={() => setNotice('전화문의')}>{img('detail-call')}전화문의</button>{img('detail-vline-two')}<button aria-pressed={isSaved} onClick={onSave}><BookmarkIcon saved={isSaved} />{isSaved?'저장됨':'저장'}</button></div>
      <div className="detail-tabs" aria-label="공고 정보 메뉴">{detailTabs.map((title,i)=><button aria-pressed={tab===i} key={title} onClick={() => navigate(i)}>{title}</button>)}</div>
      <section className="detail-section" id="dashboard-detail-0"><h3>신청 과정</h3><div className="detail-steps">{img('detail-steps')}{steps.map(([label,date],i)=><div key={label}><strong>{label}</strong><p>{date}</p>{i===0&&<p className="text-[#74777f]">가까운 고용센터를 방문해 직접 접수 또는 고용24에서 접수할 수 있어요.</p>}</div>)}</div><button className="detail-outline" onClick={() => navigate(1)}>SOAR와 함께 준비하기{img('detail-arrow')}</button></section>
      <section className="detail-section" id="dashboard-detail-1"><h3>필요 서류</h3><div className="detail-docs">{docs.map(([name,source],i)=><button key={name} onClick={() => setNotice(name)}>{png(`detail-doc-${i%2===0?'one':'two'}`,'mb-2 size-6 object-contain')}<strong>{name}</strong><small>{source}</small></button>)}</div></section>
      <section className="detail-section" id="dashboard-detail-2"><h3>상세 정보</h3><p>지원대상</p><p className="text-sm text-[#5b5e66]">{program[4]||'청년 지원 사업 대상자'}</p>{more&&<p className="mt-3 text-sm text-[#5b5e66]">신청 대상과 제출 서류는 공고별로 다릅니다.</p>}<button className="detail-outline mt-5" aria-expanded={more} onClick={() => setMore(value=>!value)}>{more?'접기':'상세정보 더보기'}</button></section>
      <section className="detail-section" id="dashboard-detail-3"><h3>댓글 {23+comments.length}</h3><form className="flex gap-2" onSubmit={event=>{event.preventDefault();const value=comment.trim();if(value){setComments(values=>[value,...values]);setComment('');}}}><input aria-label="댓글" value={comment} onChange={event=>setComment(event.target.value)} placeholder="댓글을 입력해주세요" className="min-w-0 flex-1 rounded-lg bg-[#f3f3f3] p-2 text-sm" /><button className="px-2 font-semibold text-brand">등록</button></form><ul className="mt-4 space-y-4 text-sm">{[...comments,'이걸로 많은 도움 받았어요! 추천합니다','내년 저희 지역 공고 올라오면 확인해봐야겠어요.'].map((item,i)=><li key={`${item}-${i}`}>{item}</li>)}</ul></section>
    </div>
    <div className="detail-footer"><Primary onClick={() => setNotice('신청하기')}>신청하기</Primary></div>
    {notice && <Dialog title={notice} description="이 화면에서는 예시 공고 정보를 확인할 수 있어요." onClose={() => setNotice('')} />}
  </div>;
}
