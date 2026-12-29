import CodeBlock from '../components/CodeBlock.jsx'
import RichText from '../components/RichText.jsx'
import { setupSections } from '../content/setup.js'

function Section({ section }) {
  return (
    <section id={`rs_setup_${section.id}`} className="rs_setup">
      <h2>{section.title}</h2>
      {section.text?.map((text) => <p key={text}><RichText text={text} /></p>)}
      {section.links && (
        <ul className="rs_tree">
          {section.links.map((link) => (
            <li key={link.name}><a href={link.url} target="_blank" rel="noreferrer">{link.name}</a><span>{link.desc}</span></li>
          ))}
        </ul>
      )}
      {section.steps && <ol className="rs_list">{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
      {section.links && <p>{section.after}</p>}
      {section.code && <CodeBlock file="명령 프롬프트" code={section.code} />}
      {!section.links && section.after && <p>{section.after}</p>}
      {section.tree && <ul className="rs_tree">{section.tree.map(([name, desc]) => <li key={name}><strong>{name}</strong><span>{desc}</span></li>)}</ul>}
    </section>
  )
}

export default function SetupPage() {
  const go = (id) => document.getElementById(`rs_setup_${id}`).scrollIntoView({ behavior: 'smooth' })
  return (
    <div className="rs_page rs_page_wide">
      <h1>설치·배포 안내</h1>
      <p>수업에는 필요 없습니다. 내 PC에서 만들거나 인터넷에 올릴 때 찾아보세요.</p>
      <nav className="rs_steps" aria-label="안내 목록">
        {setupSections.map((s) => <button key={s.id} type="button" className="rs_step_btn" onClick={() => go(s.id)}>{s.title}</button>)}
      </nav>
      {setupSections.map((s) => <Section key={s.id} section={s} />)}
    </div>
  )
}
