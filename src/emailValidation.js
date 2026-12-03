const dotAtom = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export function validateEmail(input) {
  const value = input.trim();
  if (!value) return { value, error: '이메일을 입력해주세요.' };

  const [local, domain, extra] = value.split('@');
  let hostname = domain;
  if (domain && /[^\x00-\x7F]/.test(domain) && /^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) {
    try {
      hostname = new URL(`https://${domain}`).hostname;
    } catch {
      hostname = '';
    }
  }
  const labels = hostname?.split('.') ?? [];
  const valid = !/\p{Script=Hangul}/u.test(value) && extra === undefined && local.length <= 64 && dotAtom.test(local)
    && labels.length >= 2 && labels.every(label => domainLabel.test(label))
    && /[a-z]/i.test(labels.at(-1)) && local.length + hostname.length + 1 <= 254;
  return { value, error: valid ? '' : '올바른 이메일 형식으로 입력해주세요.' };
}
