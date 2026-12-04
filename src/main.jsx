import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';
import { validateEmail } from './emailValidation.js';
import Intro, { Splash } from './Intro';
import Keyboard from './Keyboard';
import Curation from './Curation';
import { Asset, Dialog, ErrorText, Header, Primary, StatusBar, Title } from './Shared';

const introStages = ['intro-0', 'intro-1', 'intro-2'];
const stageOrder = [...introStages, 'login', 'terms', 'profile', 'verify', 'curation'];
const progressByStage = { terms: 25, profile: 50, verify: 50 };
const terms = ['[필수] 서비스 이용약관', '[필수] 개인정보 수집 및 이용동의', '[선택] 마케팅 정보 수신동의', '[선택] 필수 알림 동의'];
const emailInputProps = { autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false, autoComplete: 'email' };
const demoCode = '6063';
const demoDigitDelay = 180;
const digits = value => value.replace(/[^0-9]/g, '');

function Field({ id, label, value, onChange, onFocus, onBlur, placeholder, error, login, active, trailing, emailState, ...inputProps }) {
  return (
    <div className="h-[84px]">
      <label htmlFor={id} className="field-label ml-[5px]">{label}</label>
      <div data-email-state={emailState} className={`input-box ${error ? 'input-error' : active ? 'input-filled' : ''}`}>
        <input {...inputProps} id={id} value={value} onChange={event => onChange(event.target.value)} onFocus={onFocus} onBlur={onBlur} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
        {trailing}
      </div>
      {emailState ? <EmailFeedback id={`${id}-error`} error={error} login={login} />
        : error && <ErrorText id={`${id}-error`} login={login}>{error}</ErrorText>}
    </div>
  );
}

function EmailFeedback({ id, error, login }) {
  const [lastError, setLastError] = useState(error);
  if (error && error !== lastError) setLastError(error);
  return <div className="relative h-4">
    <span id={id} role="status" className="sr-only">{error}</span>
    <div className="email-feedback absolute inset-0" data-visible={Boolean(error)} aria-hidden="true">
      {lastError && <ErrorText login={login} announce={false}>{error || lastError}</ErrorText>}
    </div>
  </div>;
}

function emailFieldState({ disabled, error, focused, value, valid }) {
  if (disabled) return 'disabled';
  if (error) return 'error';
  if (focused) return value ? 'typing' : 'focused';
  if (valid) return 'valid';
  return value ? 'filled' : 'default';
}

function ClearButton({ label, onClick }) {
  return <button type="button" aria-label={`${label} 지우기`} className="grid h-full w-[38px] shrink-0 place-items-center" onPointerDown={event => event.preventDefault()} onClick={onClick}><Asset name="clear" /></button>;
}

function TermsScreen({ accepted, setAccepted, onDetails, onNext }) {
  const all = accepted.every(Boolean);
  const required = accepted[0] && accepted[1];
  return (
    <div className="step-body">
      <div className="step-content">
        <Title>{['서비스 이용약관에', '동의해주세요']}</Title>
        <fieldset className="mt-9">
          <legend className="sr-only">서비스 이용약관 동의</legend>
          <label className={`relative flex h-12 cursor-pointer items-center gap-4 rounded-lg border px-[11px] text-sm leading-5 font-semibold ${all ? 'border-[#d5e3ff] bg-[#f3f7fb] text-brand' : 'border-[#f3f3f3] bg-[#f3f3f3] text-[#747474]'}`}>
            <input type="checkbox" className="peer sr-only" checked={all} onChange={() => setAccepted(terms.map(() => !all))} />
            <span className="check-icon peer-focus-visible:outline-2"><Asset name={all ? 'check-active' : 'check-inactive'} /></span>
            약관 전체 동의
          </label>
          <div className="mt-[18px]">
            {terms.map((term, index) => (
              <div className="flex h-9 items-center justify-between gap-2 pl-3" key={term}>
                <label className={`flex h-full flex-1 cursor-pointer items-center gap-4 text-xs font-medium ${accepted[index] ? 'text-[#1a1b1f]' : 'text-[#74777f]'}`}>
                  <input type="checkbox" className="peer sr-only" checked={accepted[index]} onChange={() => setAccepted(values => values.map((value, i) => i === index ? !value : value))} />
                  <span className="check-icon peer-focus-visible:outline-2"><Asset name={accepted[index] ? 'check-all' : 'check-inactive'} className={accepted[index] ? 'scale-[0.8333]' : ''} /></span>
                  {term}
                </label>
                <button type="button" aria-label={`${term} 상세 보기`} className="grid size-8 place-items-center -mr-1" onClick={() => onDetails(term)}><Asset name="chevron" /></button>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="step-footer"><Primary disabled={!required} onClick={onNext}>다음</Primary></div>
    </div>
  );
}

function ProfileScreen({ name, setName, birth, setBirth, identity, setIdentity, onNext }) {
  const identityRef = useRef(null);
  const [identityTouched, setIdentityTouched] = useState(false);
  const identityValid = /^[1-4]$/.test(identity);
  let birthError = '';
  if (birth.length === 6) {
    const year = Number(birth.slice(0, 2));
    const month = Number(birth.slice(2, 4));
    const day = Number(birth.slice(4, 6));
    const fullYear = (/^[12]$/.test(identity) ? 1900 : 2000) + year;
    const date = new Date(fullYear, month - 1, day);
    const today = new Date();

    if (date.getMonth() !== month - 1 || date.getDate() !== day) {
      birthError = '올바른 생년월일을 입력해주세요.';
    } else if (identityValid && fullYear > today.getFullYear()) {
      birthError = '생년월일의 연도는 현재 연도보다 클 수 없어요.';
    } else if (identityValid && date > today) {
      birthError = '미래의 날짜는 입력할 수 없어요.';
    }
  } else if (identityTouched) {
    birthError = '생년월일 6자리를 모두 입력해주세요.';
  }

  const identityError = identity && !identityValid
    ? '뒷자리 첫 숫자는 1, 2, 3, 4 중 하나여야 해요.'
    : identityTouched && !identity ? '뒷자리 첫 숫자를 입력해주세요.' : '';
  const error = birthError || identityError;
  const valid = name.trim().length >= 2 && birth.length === 6 && identityValid && !birthError;
  return (
    <form className="step-body" onSubmit={event => { event.preventDefault(); if (valid) onNext(); }}>
      <div className="step-content">
        <Title>{['SOAR에서 사용하실', '회원 정보를 입력해주세요']}</Title>
        <div className="mt-9">
          <Field id="signup-name" label="이름" value={name} onChange={setName} autoComplete="off" maxLength={30} placeholder="이름을 입력해주세요" trailing={name && <ClearButton label="이름" onClick={() => setName('')} />} />
          <fieldset className="mt-2" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIdentityTouched(true);
          }}>
            <legend className="field-label mb-1">주민등록번호 앞 7자리</legend>
            <div className="flex items-center gap-3">
              <div className={`input-box w-[148px] ${birthError ? 'input-error' : birth.length ? 'input-filled' : ''}`}>
                <input aria-label="생년월일 6자리" aria-invalid={Boolean(birthError)} aria-describedby={birthError ? 'signup-identity-error' : undefined} autoComplete="off" inputMode="numeric" maxLength={6} value={birth} className={birth ? 'tracking-[13px]' : ''} placeholder="생년월일" onChange={event => {
                  const value = digits(event.target.value).slice(0, 6);
                  setBirth(value);
                  if (value.length === 6 && birth.length < 6) identityRef.current.focus();
                }} />
              </div>
              <Asset name={birth.length ? 'id-dash-active' : 'id-dash'} />
              <div className={`input-box w-8 ${identityError ? 'input-error' : identity ? 'input-filled' : ''}`}>
                <input ref={identityRef} className="id-input" aria-label="주민등록번호 뒷자리 첫 숫자" aria-invalid={Boolean(identityError)} aria-describedby={identityError ? 'signup-identity-error' : undefined} autoComplete="off" inputMode="numeric" type="password" maxLength={1} value={identity} onChange={event => setIdentity(digits(event.target.value).slice(0, 1))} />
              </div>
            </div>
            {error && <ErrorText id="signup-identity-error">{error}</ErrorText>}
          </fieldset>
        </div>
      </div>
      <div className="step-footer"><Primary type="submit" disabled={!valid}>다음</Primary></div>
    </form>
  );
}

function App() {
  const [{ stage, previousStage }, setNavigation] = useState({ stage: 'intro-0', previousStage: null });
  const [showSplash, setShowSplash] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const isBack = stageOrder.indexOf(stage) < stageOrder.indexOf(previousStage);
  const sceneClass = `scene-motion ${isBack ? 'scene-back' : 'scene-forward'}`;
  const previousProgress = progressByStage[previousStage] ?? 0;
  const [accepted, setAccepted] = useState(() => terms.map(() => false));
  const [name, setName] = useState('');
  const [birth, setBirth] = useState('');
  const [identity, setIdentity] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [fillingCode, setFillingCode] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [deadline, setDeadline] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [notice, setNotice] = useState(0);
  const [keyboardField, setKeyboardField] = useState(null);
  const [focusedField, setFocusedField] = useState(null);
  const [dialog, setDialog] = useState(null);

  useEffect(() => {
    if (!deadline) return;
    const tick = () => setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [deadline]);

  useEffect(() => {
    if (!deadline) return;
    let digitsShown = 0;
    const timer = setInterval(() => {
      digitsShown += 1;
      setCode(demoCode.slice(0, digitsShown));
      if (digitsShown === demoCode.length) {
        clearInterval(timer);
        setFillingCode(false);
        setNotice(Date.now());
      }
    }, demoDigitDelay);
    return () => clearInterval(timer);
  }, [deadline]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(0), 3600);
    return () => clearTimeout(timer);
  }, [notice]);

  function closeKeyboard() {
    document.activeElement?.blur?.();
    setKeyboardField(null);
  }

  function go(next) {
    closeKeyboard();
    if (next !== stage) setNavigation({ stage: next, previousStage: stage });
  }

  function mark(field) {
    setTouched(previous => ({ ...previous, [field]: true }));
  }

  function updateCode(value) {
    const next = digits(value).slice(0, 6);
    setCode(next);
    setCodeError(next.length >= 4 && next !== demoCode ? '인증번호를 다시 확인해주세요' : '');
    setNotice(0);
  }

  const loginValidation = validateEmail(loginEmail);
  const signupValidation = validateEmail(email);
  const emailValidations = { 'login-email': loginValidation, 'signup-email': signupValidation };
  const loginEmailValid = !loginValidation.error;
  const passwordValid = password.length >= 8 && /[0-9]/.test(password);
  const signupEmailValid = !signupValidation.error;
  const expired = Boolean(deadline) && remaining === 0;
  const validCode = Boolean(deadline) && !expired && code === demoCode;

  function sendCode(resend = false) {
    mark('signup-email');
    if (!signupEmailValid || fillingCode || Boolean(deadline) !== resend) return;
    setEmail(signupValidation.value);
    updateCode('');
    setFillingCode(true);
    setRemaining(180);
    setDeadline(Date.now() + 180000);
    closeKeyboard();
  }

  function verifyCode() {
    if (!deadline || expired || code.length < 4) return;
    if (!validCode) {
      setCodeError('인증번호를 다시 확인해주세요');
      return;
    }
    setBirth('');
    setIdentity('');
    setDeadline(0);
    setEmail('');
    setTouched({});
    updateCode('');
    go('curation');
  }

  function keyboardDone() {
    if (keyboardField === 'signup-email') {
      sendCode();
      closeKeyboard();
      return;
    }
    if (keyboardField === 'login-email' || keyboardField === 'login-password') return submitLogin();
    if (keyboardField === 'signup-code' && code.length >= 4) return verifyCode();
    closeKeyboard();
  }

  const fieldSetters = {
    'login-email': setLoginEmail,
    'login-password': setPassword,
    'signup-email': setEmail,
    'signup-code': updateCode,
  };

  function typeKey(key) {
    const input = document.getElementById(keyboardField);
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const from = key === 'Backspace' && start === end ? Math.max(0, start - 1) : start;
    const insertion = key === 'Backspace' ? '' : key;
    const limit = input.maxLength > 0 ? input.maxLength : 254;
    if (keyboardField === 'signup-code' && (fillingCode || /[^0-9]/.test(insertion))) return;
    if (input.value.length - (end - from) + insertion.length > limit) return;
    fieldSetters[keyboardField](input.value.slice(0, from) + insertion + input.value.slice(end));
    requestAnimationFrame(() => input.setSelectionRange(from + insertion.length, from + insertion.length));
  }

  function keyboardInput(id) {
    return {
      inputMode: 'none',
      onFocus: () => { setFocusedField(id); setKeyboardField(id); },
      onBlur: () => {
        setFocusedField(current => current === id ? null : current);
        const validation = emailValidations[id];
        if (validation) {
          fieldSetters[id](validation.value);
          if (validation.value && validation.error) mark(id);
        } else {
          mark(id);
        }
      },
      onKeyDown: event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Escape' || event.key === 'Enter') {
          event.preventDefault();
          if (event.key === 'Escape') closeKeyboard();
          else keyboardDone();
        }
      },
    };
  }

  if (stage.startsWith('intro-')) return <main className="screen">
    <StatusBar />
    <div className="scene-motion" inert={showSplash}>
      <Intro stage={stage} onNext={() => go('login')} onSkip={() => go('login')} onSelect={index => go(introStages[index])} />
    </div>
    {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
  </main>;

  if (stage === 'curation') return <main className="screen"><StatusBar /><Curation userName={name} onExit={() => go('login')} /></main>;

  const loginErrors = {
    email: touched['login-email'] ? loginValidation.error : '',
    password: touched['login-password'] && password && !passwordValid ? '비밀번호를 다시 확인해주세요' : '',
  };
  const signupEmailError = touched['signup-email'] && !deadline ? signupValidation.error : '';
  const loginEmailState = emailFieldState({ error: loginErrors.email, focused: focusedField === 'login-email', value: loginEmail, valid: loginEmailValid });
  const signupEmailState = emailFieldState({ disabled: Boolean(deadline), error: signupEmailError, focused: focusedField === 'signup-email', value: email, valid: signupEmailValid });
  const inputCodeError = expired ? '인증 시간이 만료되었어요' : codeError;
  const time = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
  const keyboardOpen = Boolean(keyboardField);

  function submitLogin() {
    mark('login-email');
    if (!loginEmailValid || !passwordValid) {
      closeKeyboard();
      return;
    }
    setLoginEmail(loginValidation.value);
    closeKeyboard();
    setDialog({ title: '로그인', description: '프로토타입에서는 실제 계정으로 로그인할 수 없어요.' });
  }

  function infoDialog(title) {
    closeKeyboard();
    setDialog({ title, description: '회원가입 흐름을 체험하는 프로토타입입니다.' });
  }

  return (
    <main className="screen" onPointerDown={event => {
      if (keyboardOpen && !event.target.closest('input, button, label, [data-keyboard]')) closeKeyboard();
    }}>
      <StatusBar />
      <div className={sceneClass} key={stage}>
      {stage === 'login' && <>
        <Header close onBack={() => go('intro-2')} />
        <div className="login-scroll">
          <div className="px-4 pt-[76px] pb-11">
            <Title login>{['SOAR 에', '오신 것을 환영해요!']}</Title>
            <div className="mt-[38px] space-y-[9px]">
              <Field id="login-email" label="이메일 (아이디)" value={loginEmail} onChange={setLoginEmail} placeholder="이메일을 입력해주세요" active={loginEmailValid} login error={loginErrors.email} emailState={loginEmailState} {...emailInputProps} trailing={loginEmailValid && <ClearButton label="이메일" onClick={() => setLoginEmail('')} />} {...keyboardInput('login-email')} />
              <Field id="login-password" label="비밀번호" value={password} onChange={setPassword} placeholder="비밀번호를 입력해주세요" type={showPassword ? 'text' : 'password'} active={passwordValid} login error={loginErrors.password} autoComplete="off" maxLength={100} trailing={password && <>
                <button type="button" className={`relative grid h-full shrink-0 place-items-center ${passwordValid ? 'w-6' : 'w-[42px]'}`} onPointerDown={event => event.preventDefault()} onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}>
                  {showPassword ? <><Asset name="eye-pupil" className="absolute" /><Asset name="eye-arc" className="absolute -translate-y-0.5" /></> : <Asset name="eye-hidden" />}
                </button>
                {passwordValid && <ClearButton label="비밀번호" onClick={() => setPassword('')} />}
              </>} {...keyboardInput('login-password')} />
            </div>
            <div className="mt-[38px]">
              <Primary className="email-cta" disabled={!loginEmailValid || !passwordValid} onClick={submitLogin}>로그인</Primary>
              <button type="button" className="mt-1.5 h-11 w-full rounded-lg border border-[#f2f0f0] text-sm font-bold text-brand" onClick={() => go('terms')}>회원가입</button>
              <button type="button" className="mx-auto mt-[15px] block h-5 text-xs font-medium text-[#919090]" onClick={() => infoDialog('이메일・비밀번호 찾기')}>이메일・비밀번호 찾기</button>
            </div>
            <div className="mt-[47px] flex h-4 items-center gap-3 text-xs font-semibold text-[#74777f]">
              <span className="divider-slot"><Asset name="divider" /></span>또는<span className="divider-slot"><Asset name="divider" /></span>
            </div>
            <button type="button" className="relative mt-5 flex h-[45px] w-full items-center justify-center rounded-md bg-[#fee500] text-[15px] font-semibold text-black/85" onClick={() => infoDialog('카카오 로그인')}>
              <Asset name="kakao" className="absolute left-3.5" />카카오 로그인
            </button>
          </div>
        </div>
      </>}

      {stage === 'terms' && <>
        <Header progress={25} previousProgress={previousProgress} onBack={() => go('login')} />
        <TermsScreen accepted={accepted} setAccepted={setAccepted} onNext={() => go('profile')} onDetails={title => setDialog({ title, description: '이 약관의 전문은 프로토타입에 포함되어 있지 않아요.' })} />
      </>}

      {stage === 'profile' && <>
        <Header progress={50} previousProgress={previousProgress} onBack={() => go('terms')} />
        <ProfileScreen name={name} setName={setName} birth={birth} setBirth={setBirth} identity={identity} setIdentity={setIdentity} onNext={() => go('verify')} />
      </>}

      {stage === 'verify' && <>
        <Header progress={50} previousProgress={previousProgress} onBack={() => { setDeadline(0); setFillingCode(false); updateCode(''); go('profile'); }} />
        <div className={`step-body ${keyboardOpen ? 'with-keyboard' : ''}`}>
          <div className="step-content">
            <Title>{['SOAR에서 사용하실', '이메일을 입력해주세요']}</Title>
            <div className="mt-9 h-[84px]">
              <label htmlFor="signup-email" className="field-label ml-[5px]">이메일</label>
              <div data-email-state={signupEmailState} className={`input-box email-box ${signupEmailError ? 'input-error' : signupEmailValid && !deadline ? 'email-filled' : ''}`}>
                <input id="signup-email" {...emailInputProps} value={email} onChange={event => setEmail(event.target.value)} placeholder="이메일을 입력해주세요" aria-invalid={Boolean(signupEmailError)} aria-describedby={signupEmailError ? 'signup-email-error' : undefined} disabled={Boolean(deadline)} {...keyboardInput('signup-email')} />
                <button type="button" className="email-cta h-full w-[92px] shrink-0 rounded-r-[3px] bg-brand text-xs font-semibold text-white disabled:bg-[#e0e2ec]" disabled={!signupEmailValid || Boolean(deadline)} onClick={() => sendCode()}>인증메일 요청</button>
              </div>
              <EmailFeedback id="signup-email-error" error={signupEmailError} />
            </div>
            <div className="mt-[18px]">
              <label htmlFor="signup-code" className="field-label ml-2">인증번호 입력</label>
              <div className={`code-box ${inputCodeError ? 'code-error' : validCode ? 'code-valid' : deadline && keyboardField === 'signup-code' ? 'code-focus' : ''}`}>
                <input id="signup-code" value={code} disabled={!deadline || expired} readOnly={fillingCode} placeholder="4자리 숫자 입력" autoComplete="one-time-code" maxLength={6} onChange={event => updateCode(event.target.value)} aria-invalid={Boolean(inputCodeError)} aria-describedby={inputCodeError ? 'signup-code-error' : undefined} {...keyboardInput('signup-code')} />
                {deadline > 0 && <span className="pr-2.5 text-base font-bold text-[#444] tabular-nums" aria-label={`남은 시간 ${time}`}>{time}</span>}
              </div>
              <div className="h-7 pt-0.5">{inputCodeError && <ErrorText id="signup-code-error" offsetIcon>{inputCodeError}</ErrorText>}</div>
              <button type="button" className="mx-auto block h-5 text-xs font-semibold text-[#919090]" disabled={!deadline || fillingCode} onClick={() => sendCode(true)}>새로운 코드 받기</button>
            </div>
          </div>
          <div className={`step-footer relative ${keyboardField === 'signup-email' && !deadline ? 'invisible' : ''}`}>
            {notice > 0 && <div key={notice} className="notice-motion mb-2 flex min-h-12 items-center rounded bg-[#44474e] px-4 py-2 text-sm text-white" role="status">
              실제 메일은 발송되지 않아요. 데모 번호를 입력했어요.
            </div>}
            <Primary disabled={!validCode} onClick={verifyCode}>다음</Primary>
          </div>
        </div>
      </>}

      {keyboardOpen && <div className="keyboard-panel" data-keyboard><Keyboard key={keyboardField} mode={keyboardField === 'signup-code' ? 'numeric' : emailValidations[keyboardField] ? 'email' : 'text'} onKey={typeKey} onDone={keyboardDone} /></div>}
      </div>
      {dialog && <Dialog {...dialog} onClose={() => setDialog(null)} />}
    </main>
  );
}

const desktopStyles = `
.desktop-intro {
  display: none;
}

@media (min-width: 900px) {
  body {
    --desktop-shell-width: min(calc(100vw - 96px), 1040px);
    --desktop-app-center: calc(50% + var(--desktop-shell-width) / 2 - 180px);
    background:
      radial-gradient(ellipse 95% 74% at 69% 113%, #9dcaff 0 43%, transparent 43.3%),
      radial-gradient(ellipse 99% 76% at 91% 109%, #c4deff 0 58%, transparent 58.3%),
      #edf5ff;
    --desktop-shell-width: min(calc(100vw - 64px), 1216px);
    --desktop-right-inset: clamp(0px, calc((100vw - 1100px) * 0.215), 73px);
    --desktop-app-center: calc(50% + var(--desktop-shell-width) / 2 - var(--desktop-right-inset) - 180px);
    background: linear-gradient(233.04deg, #005cbb 12.012%, #002a55 126.65%);
    background-attachment: fixed;
  }

  .desktop-shell {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 360px;
    align-items: center;
    gap: clamp(40px, 7vw, 112px);
    gap: clamp(24px, 5vw, 72px);
    width: var(--desktop-shell-width);
    margin-inline: auto;
    padding-right: var(--desktop-right-inset);
  }

  .desktop-intro {
    display: block;
    padding-block: 32px;
    color: #102c50;
    padding-block: 24px;
    translate: 0 4.4px;
    color: white;
  }

  .desktop-brand {
    display: inline-flex;
    display: flex;
    align-items: center;
    gap: 10px;
    gap: 12.5px;
    width: fit-content;
    height: 60px;
  }

  .desktop-brand-symbol {
    display: grid;
    width: 50.125px;
    height: 48.471px;
    width: 62.656px;
    height: 60.589px;
    place-items: center;
  }

  .desktop-brand-symbol img { transform: rotate(4.13deg); }
  .desktop-brand-wordmark img { margin-inline: -0.64px; }
  .desktop-brand-wordmark img { margin-inline: -0.8px; }

  .desktop-intro h1 {
    margin-top: 8px;
    font-size: clamp(44px, 5.9vw, 60px);
    font-weight: 600;
    line-height: 120%;
    letter-spacing: -0.055em;
    margin: 36.6px 0 0 3px;
    font-size: clamp(25px, 2.78vw, 40px);
    font-weight: 400;
    line-height: 1.2;
    word-break: keep-all;
  }

  .desktop-intro h1 > span { display: block; }
  .desktop-intro h1 > span + span { margin-top: 0.12em; }

  .desktop-highlight {
    position: relative;
    display: inline-block;
  }

  .desktop-highlight img {
    position: absolute;
    top: -0.24em;
    left: 0.32em;
  }

  .desktop-highlight img + img { left: 1.14em; }

  .desktop-intro p {
    margin-top: 24px;
    color: #325574;
    font-size: clamp(15px, 1.65vw, 20px);
    font-weight: 500;
    line-height: 1.65;
    margin-top: 28.6px;
    font-size: clamp(15px, 1.53vw, 22px);
    font-weight: 400;
    line-height: 1.4;
    word-break: keep-all;
  }

  .desktop-app .screen {
    border-radius: 20px;
    outline: 1px solid #1a4d861a;
    box-shadow: 0 20px 68px #16457b29;
    border-radius: 12px;
    box-shadow: 3px 4px 21px #29558b33;
  }

  .desktop-app .cur-sheet {
    left: var(--desktop-app-center);
  }

  .desktop-app dialog:not(.cur-sheet) {
    left: var(--desktop-app-center);
    right: auto;
    translate: -50% 0;
  }
}
`;

function DesktopLayout() {
  const assets = `${import.meta.env.BASE_URL}assets/`;
  const highlight = label => <strong className="desktop-highlight">
    <img src={`${assets}desktop-frame-accent.svg`} alt="" />
    <img src={`${assets}desktop-frame-accent.svg`} alt="" />
    {label}
  </strong>;
  return <>
    <style>{desktopStyles}</style>
    <div className="desktop-shell">
    <aside className="desktop-intro" aria-labelledby="desktop-intro-title">
      <div className="desktop-brand">
        <span className="desktop-brand-symbol">
          <img src={`${assets}desktop-soar-symbol.svg`} alt="" />
        </span>
        <span className="desktop-brand-wordmark">
          <img src={`${assets}desktop-soar-wordmark.svg`} alt="SOAR" />
        </span>
      </div>
      <h1 id="desktop-intro-title">나에게 맞는<br />청년 지원 사업을<br />찾아보세요</h1>
      <p>주거, 일자리, 교육, 복지문화까지.<br />내 조건에 맞는 지원 사업을 SOAR에서 만나보세요.</p>
    </aside>
    <div className="desktop-app"><App /></div>
      <aside className="desktop-intro" aria-labelledby="desktop-intro-title">
        <div className="desktop-brand">
          <span className="desktop-brand-symbol">
            <img src={`${assets}desktop-frame-symbol.svg`} alt="" />
          </span>
          <span className="desktop-brand-wordmark">
            <img src={`${assets}desktop-frame-wordmark.svg`} alt="SOAR" />
          </span>
        </div>
        <h1 id="desktop-intro-title">
          <span>청년 맞춤 정책 {highlight('추천')}부터 {highlight('지원')}까지</span>
          <span>모든 과정을 함께하는 <strong>나만의 가이드</strong></span>
        </h1>
        <p>주거, 일자리, 교육, 복지 문화까지. 내 조건에 맞는 지원 사업을 만나보세요</p>
      </aside>
      <div className="desktop-app"><App /></div>
    </div>
  </>;
}

createRoot(document.getElementById('root')).render(<DesktopLayout />);
