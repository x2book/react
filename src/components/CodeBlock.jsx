import CopyButton from './CopyButton.jsx'

export default function CodeBlock({ code, file }) {
  return (
    <figure className="rs_code">
      <figcaption className="rs_code_head">
        <span>{file}</span>
        <CopyButton text={code} />
      </figcaption>
      <pre className="rs_code_body" tabIndex={0}><code>{code}</code></pre>
    </figure>
  )
}
