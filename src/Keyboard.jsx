import { useState } from 'react';

const letterRows = {
  korean: ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'],
  shiftedKorean: ['ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'],
  english: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
  symbols: ['!@#$%^&*()', '~`_+-={}:', '[\\];\'",'],
};

const baseKey = 'flex min-w-0 cursor-pointer touch-manipulation select-none items-center justify-center rounded-[4.5px] leading-none shadow-[0_1px_0.5px_rgba(0,0,0,0.14)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#176bd9]';

function Key({ children, onPress, label, pressed, shade = 'white', className = '' }) {
  const isGray = shade === 'gray';
  const background = isGray ? 'bg-[#d1d1d1] active:bg-[#bdbdbd]' : 'bg-white active:bg-[#f2f2f2]';

  return (
    <button
      type="button"
      className={`${baseKey} ${background} ${className}`}
      aria-label={label}
      aria-pressed={pressed}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onPress}
    >
      {children}
    </button>
  );
}

function KeyboardAsset({ name, className = '' }) {
  return <img alt="" draggable={false} className={`pointer-events-none block max-w-none ${className}`} src={`./assets/keyboard-${name}.svg`} />;
}

function KeyboardLetters({ onKey, onDone, email }) {
  const [language, setLanguage] = useState(email ? 'english' : 'korean');
  const [shifted, setShifted] = useState(false);
  const [symbolMode, setSymbolMode] = useState(false);

  let rows = letterRows[language];
  if (symbolMode) rows = letterRows.symbols;
  else if (shifted) rows = language === 'korean' ? letterRows.shiftedKorean : rows.map((row) => row.toUpperCase());

  function pressLetter(letter) {
    onKey(letter);
    if (shifted) setShifted(false);
  }

  function toggleLanguage() {
    setLanguage((previous) => previous === 'korean' ? 'english' : 'korean');
    setShifted(false);
    setSymbolMode(false);
  }

  const renderLetters = (row) => Array.from(row, (key) => (
    <Key key={key} onPress={() => pressLetter(key)}>{key}</Key>
  ));

  return (
    <div role="group" aria-label="화면 키보드" className="h-[250px] w-full shrink-0 bg-[#e6e6e6] px-[8px] pt-[8px] text-[18px] [font-family:'Noto_Sans_KR','Apple_SD_Gothic_Neo',sans-serif] [font-weight:450]">
      <div className="grid h-[34px] grid-cols-10 gap-[5px] font-normal [font-family:Roboto,Arial,sans-serif]">
        {renderLetters('1234567890')}
      </div>
      <div className="mt-[7px] grid h-[42px] grid-cols-10 gap-[5px]">
        {renderLetters(rows[0])}
      </div>
      <div className="mx-[17px] mt-[7px] grid h-[42px] grid-cols-9 gap-[5px]">
        {renderLetters(rows[1])}
      </div>
      <div className="mt-[8px] grid h-[42px] grid-cols-[42px_minmax(0,1fr)_42px] gap-[10px]">
        <Key shade="gray" label="시프트" pressed={shifted} onPress={() => setShifted((prior) => !prior)}>
          <KeyboardAsset name="shift" />
        </Key>
        <div className="grid grid-cols-7 gap-[5px]">
          {renderLetters(rows[2])}
        </div>
        <Key shade="gray" label="한 글자 지우기" onPress={() => onKey('Backspace')}>
          <KeyboardAsset name="backspace" />
        </Key>
      </div>
      <div className="mt-[7px] grid h-[42px] grid-cols-[47px_30px_30px_minmax(0,1fr)_30px_47px] gap-[5px]">
        <Key shade="gray" label="특수문자" pressed={symbolMode} onPress={() => { setSymbolMode((prior) => !prior); setShifted(false); }}>
          {symbolMode ? 'ABC' : '!#1'}
        </Key>
        <Key shade="gray" label={language === 'korean' ? '영어로 전환' : '한글로 전환'} onPress={toggleLanguage}>
          <KeyboardAsset name="language" className={language === 'english' ? 'rotate-180' : ''} />
        </Key>
        <Key onPress={() => onKey(email ? '@' : '?')}>{email ? '@' : '?'}</Key>
        <button
          type="button"
          aria-label="띄어쓰기"
          className="relative min-w-0 cursor-pointer touch-manipulation select-none rounded-[4.5px] bg-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#176bd9] max-[359px]:overflow-hidden"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => onKey(' ')}
        >
          <KeyboardAsset name="space" className="absolute left-1/2 top-0 -translate-x-1/2" />
        </button>
        <Key onPress={() => onKey('.')}>.</Key>
        <Key shade="gray" label="입력 완료" onPress={onDone}>
          <KeyboardAsset name="enter" />
        </Key>
      </div>
    </div>
  );
}

function KeyboardNumbers({ onKey, onDone }) {
  const numberKey = (digit) => (
    <Key key={digit} className="pt-[2px] text-[28px] tracking-[-2.24px]" onPress={() => onKey(digit)}>{digit}</Key>
  );
  const grayPlaceholder = <div aria-hidden="true" className="rounded-[4.5px] bg-[#d1d1d1] shadow-[0_1px_0.5px_rgba(0,0,0,0.14)]" />;

  return (
    <div role="group" aria-label="숫자 키패드" className="grid h-[250px] w-full shrink-0 grid-cols-4 grid-rows-[repeat(4,52px)] gap-x-[8px] gap-y-[7px] bg-[#e6e6e6] px-[8px] pt-[9px] [font-family:Roboto,Arial,sans-serif]">
      {Array.from('123', numberKey)}
      <Key shade="gray" label="한 글자 지우기" onPress={() => onKey('Backspace')}>
        <KeyboardAsset name="numeric-backspace" />
      </Key>
      {Array.from('456', numberKey)}
      <Key shade="gray" className="text-[18px] font-medium tracking-[-1.44px] text-brand [font-family:'Noto_Sans_KR','Apple_SD_Gothic_Neo',sans-serif]" onPress={onDone}>이동</Key>
      {Array.from('789', numberKey)}
      <div aria-hidden="true" className="flex select-none items-center justify-center rounded-[4.5px] bg-[#d1d1d1] pb-[2px] text-[26px] leading-none text-black shadow-[0_1px_0.5px_rgba(0,0,0,0.14)]">.-</div>
      <div aria-hidden="true" className="relative rounded-[4.5px] bg-[#d1d1d1] max-[359px]:overflow-hidden">
        <KeyboardAsset name="numeric-blank" className="absolute left-1/2 top-0 -translate-x-1/2" />
      </div>
      {numberKey('0')}
      <div aria-hidden="true" className="relative rounded-[4.5px] bg-[#d1d1d1] max-[359px]:overflow-hidden">
        <KeyboardAsset name="numeric-blank" className="absolute left-1/2 top-0 -translate-x-1/2" />
      </div>
      {grayPlaceholder}
    </div>
  );
}

export default function Keyboard({ mode = 'text', onKey, onDone }) {
  return mode === 'numeric' ? <KeyboardNumbers onKey={onKey} onDone={onDone} /> : <KeyboardLetters onKey={onKey} onDone={onDone} email={mode === 'email'} />;
}
