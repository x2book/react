const app = ({ change, second }) => `import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', city: '' })

  function change(e) {
    ${change}
  }

  return (
    <>
      <p>이름 <input name="name" value={form.name} onChange={change} /></p>
      <p>도시 ${second}</p>
      <h2>{form.name}님은 {form.city}에 삽니다</h2>
    </>
  )
}
`
const good = 'setForm({ ...form, [e.target.name]: e.target.value })'
const city = '<input name="city" value={form.city} onChange={change} />'
const isFilled = async ({ text, type }) => {
  await type('민지', 0)
  await type('부산', 1)
  return text().includes('민지님은 부산에 삽니다')
}

export default {
  day: 33,
  title: '입력창 여러 개 묶기',
  goal: '입력창이 늘어나도 useState 하나로 다룹니다.',
  docs: { title: '객체 State 업데이트하기', url: 'https://ko.react.dev/learn/updating-objects-in-state' },
  concepts: [
    {
      title: '값을 { } 하나에 모읍니다',
      text: ['입력창마다 `useState`를 만들면 금방 많아집니다. `form` 하나에 모으고, 입력창에는 `name`으로 이름표를 붙입니다.'],
      demo: app({ change: good, second: city }).trimEnd(),
    },
    {
      title: '[e.target.name]은 "지금 쓰고 있는 칸의 이름"입니다',
      text: ['이름 칸에 쓰면 `e.target.name`은 `name`, 도시 칸에 쓰면 `city`입니다. 대괄호로 감싸면 그 글자가 칸 이름이 됩니다.', '그래서 함수 하나로 모든 입력창을 처리합니다. `...form`을 빼먹으면 다른 칸이 지워집니다.'],
    },
  ],
  cards: [
    { id: 'form_change', ask: '입력창 여러 개를 함수 하나로 바꾸려면?', formula: 'setForm({ ⟦...form⟧, ⟦[e.target.name]⟧: e.target.value })', tip: '나머지는 그대로, 지금 칸만 바꾸기.' },
    { id: 'input_name', ask: 'form.city와 이어지는 입력창은?', formula: '<input ⟦name="city"⟧ value={⟦form.city⟧} onChange={change} />', tip: 'name과 form의 칸 이름이 같아야 한다.' },
  ],
  quiz: {
    pick: { ask: "form이 { name: '민지', city: '' }일 때 { ...form, city: '부산' }은?", options: ["{ city: '부산' }", "{ name: '민지', city: '부산' }", "{ name: '', city: '부산' }"], answer: 1, why: 'name은 그대로 두고 city만 바뀝니다.' },
    word: { ask: '지금 쓰는 칸만 바꾸세요.', code: 'setForm({ ⟦...form⟧, [e.target.⟦name⟧]: e.target.⟦value⟧ })', extra: ['city'] },
    line: { ask: 'form.email과 이어지는 입력창을 써 보세요. name, value, onChange={change} 순서로 씁니다.', answer: '<input name="email" value={form.email} onChange={change} />', hint: '<input name="_____" value={form._____} onChange={______} />' },
  },
  live: [
    {
      mission: '도시를 쓰면 이름이 사라집니다. `setForm`의 `{` 바로 뒤에 원래 내용을 펼쳐 넣어 보세요.',
      hint: good,
      code: app({ change: 'setForm({ [e.target.name]: e.target.value })', second: city }),
      solution: app({ change: good, second: city }),
      check: async (tools) => await isFilled(tools) || '이름과 도시를 차례로 써도 둘 다 남아야 합니다. ...form을 넣어 보세요.',
    },
    {
      mission: '도시 칸이 아직 `form`과 이어지지 않았습니다. `name`, `value`, `onChange`를 붙여 보세요.',
      hint: city,
      code: app({ change: good, second: '<input />' }),
      solution: app({ change: good, second: city }),
      check: async (tools) => await isFilled(tools) || 'name="city", value={form.city}, onChange={change} 세 가지가 필요합니다.',
    },
    {
      mission: '`change` 함수를 처음부터 써 보세요. 어느 칸에 쓰든 그 칸만 바뀌어야 합니다.',
      hint: good,
      code: app({ change: '// 여기에 지금 쓰는 칸만 바꾸는 코드', second: city }),
      solution: app({ change: good, second: city }),
      check: async (tools) => await isFilled(tools) || 'setForm 안에 { }를 만들고, 원래 내용을 펼친 뒤 [e.target.name]을 바꿔 보세요.',
    },
  ],
}
