// `백틱`으로 감싼 부분을 <code>로 바꿔 줍니다.
export default function RichText({ text }) {
  return text.split('`').map((part, i) => (i % 2 === 1 ? <code key={i} className="rs_inline_code">{part}</code> : part))
}
