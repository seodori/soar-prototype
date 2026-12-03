import { useEffect, useRef } from 'react';

export function Asset({ name, className = '', alt = '' }) {
  return <img draggable="false" className={`block shrink-0 max-w-none ${className}`} src={`${import.meta.env.BASE_URL}assets/${name}.svg`} alt={alt} />;
}

export function BookmarkIcon({ saved }) {
  return <Asset name={saved ? 'bookmark-active' : 'bookmark-inactive'} />;
}

export function StatusBar() {
  return (
    <div aria-hidden="true" data-status-bar="fixed" className="relative z-20 flex h-6 shrink-0 items-center justify-between bg-white pr-4 pl-3 text-sm font-medium text-[#1b1c1c]">
      <span>12:30</span>
      <div className="flex items-center gap-1">
        <Asset name="android-wifi" /><Asset name="android-cellular" /><Asset name="android-battery" className="ml-1" />
      </div>
    </div>
  );
}

export function Header({ onBack, close, progress, previousProgress = 0 }) {
  return (
    <header className="shrink-0">
      <div className="flex h-14 items-center px-2">
        <button type="button" className="relative grid size-10 place-items-center rounded-lg" onClick={onBack} aria-label={close ? '닫기' : '뒤로 가기'}>
          {close ? <Asset name="close" /> : <Asset name="back" className="rotate-90" />}
        </button>
      </div>
      {progress && (
        <div className="relative h-0" role="progressbar" aria-label="회원가입 진행" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="absolute z-10 h-1 w-full bg-[#e0e2ec]">
            <div className="progress-motion h-full bg-[#5b5e66]" style={{ width: `${progress}%`, '--previous-progress': `${previousProgress}%` }} />
          </div>
        </div>
      )}
    </header>
  );
}

export function Primary({ children, className = '', ...props }) {
  return <button className={`primary-action h-11 w-full shrink-0 rounded-lg bg-brand text-sm leading-5 font-bold text-white enabled:active:bg-[#126cde] disabled:bg-[#a9abb4] ${className}`} type="button" {...props}>{children}</button>;
}

export function Title({ children, login = false }) {
  return <h1 className={login ? 'font-semibold text-[26px] leading-8 [&>span+span]:mt-1' : 'font-semibold text-2xl leading-8'}>{children.map(line => <span key={line} className="block">{line}</span>)}</h1>;
}

export function ErrorText({ id, children, login = false, offsetIcon = false, announce = true }) {
  return <p className="relative flex h-4 items-center gap-0.5 text-[10px] leading-4 text-[#ff3b30]" id={id} role={announce ? 'status' : undefined}>
    <span className="relative size-3 shrink-0" aria-hidden="true">
      <Asset name={login ? 'login-error' : 'field-error'} className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${offsetIcon ? 'top-[30px]' : 'top-1/2'} ${login ? '' : 'scale-50'}`} />
    </span>{children}
  </p>;
}

export function Dialog({ title, description, onClose, actionLabel = '닫기', onAction }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" className="m-auto w-[min(calc(100%-32px),328px)] rounded-2xl bg-white p-5 text-[#1a1b1f] backdrop:bg-black/35" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div>
        <h2 id="dialog-title" className="text-lg font-bold">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5b5e66]">{description}</p>
        <Primary className="mt-5" onClick={onAction || onClose}>{actionLabel}</Primary>
      </div>
    </dialog>
  );
}
