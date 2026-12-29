import { toFiles } from '../lib/runCode.js'
import OpenInPlayground from './OpenInPlayground.jsx'
import RichText from './RichText.jsx'
import RunView from './RunView.jsx'

function Demo({ code }) {
  const files = Object.entries(toFiles(code))
  return (
    <div className="rs_live_grid">
      <div className="rs_demo_code">
        {files.map(([name, text]) => (
          <div key={name}>
            {files.length > 1 && <p className="rs_demo_name">{name}</p>}
            <pre tabIndex={0}><code>{text}</code></pre>
          </div>
        ))}
      </div>
      <RunView code={code} />
    </div>
  )
}

export default function Concept({ concept }) {
  return (
    <section className="rs_concept">
      <h3>{concept.title}</h3>
      {concept.text.map((text) => <p key={text}><RichText text={text} /></p>)}
      {concept.demo && <Demo code={concept.demo} />}
      {concept.demo && <OpenInPlayground code={concept.demo} className="rs_copy rs_demo_open" />}
    </section>
  )
}
