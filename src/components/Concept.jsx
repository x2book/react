import CodeBlock from './CodeBlock.jsx'
import RichText from './RichText.jsx'

function Block({ block }) {
  switch (block.t) {
    case 'p':
      return <p><RichText text={block.text} /></p>
    case 'code':
      return <CodeBlock code={block.code} file={block.file} />
    case 'list':
      return <ul className="rs_list">{block.items.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>
    case 'tree':
      return (
        <ul className="rs_tree">
          {block.items.map(([name, desc]) => (
            <li key={name} style={{ '--depth': name.search(/\S/) / 2 }}>
              <code>{name.trim()}</code>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      )
    case 'compare':
      return (
        <ul className="rs_compare">
          {block.rows.map(([html, jsx, why]) => (
            <li key={html}>
              <code className="rs_compare_old">{html}</code>
              <code className="rs_compare_new">{jsx}</code>
              <span>{why}</span>
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

export default function Concept({ concept }) {
  return (
    <section className="rs_concept">
      <h3>{concept.title}</h3>
      {concept.blocks.map((block, i) => <Block key={i} block={block} />)}
    </section>
  )
}
