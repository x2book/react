export default {
  day: 15,
  title: '버튼 누르기 (onClick)',
  goal: '버튼을 누르면 무언가 일어나게 합니다.',
  concepts: [
    {
      title: 'onClick은 "누르면"입니다',
      text: ['`onClick={() => 할 일}` 모양으로 씁니다. "누르면 이 일을 해 줘"라고 읽으세요. `alert`는 알림을 띄우는 명령입니다. 버튼을 눌러 보세요.'],
      demo: `export default function App() {
  return (
    <button onClick={() => alert('안녕하세요')}>
      눌러 보세요
    </button>
  )
}`,
    },
    {
      title: '할 일에 이름을 붙일 수도 있습니다',
      text: ['할 일을 함수로 만들고 이름만 넣습니다. `hello()`처럼 괄호를 붙이면 누르기도 전에 실행됩니다.'],
      demo: `export default function App() {
  function hello() {
    alert('반갑습니다')
  }

  return <button onClick={hello}>인사하기</button>
}`,
    },
  ],
  cards: [
    { id: 'on_click', ask: '버튼을 누르면 "안녕" 알림을 띄우려면?', formula: "<button ⟦onClick⟧={⟦() =>⟧ alert('안녕')}>", tip: 'onClick = 누르면. C는 대문자.' },
    { id: 'on_click_name', ask: '만들어 둔 hello 함수를 버튼에 연결하려면?', formula: '<button onClick={⟦hello⟧}>', tip: '이름만 넣기. 괄호 () 금지.' },
  ],
  quiz: {
    pick: { ask: '버튼을 눌렀을 때 save가 실행되는 올바른 코드는?', options: ['<button onClick={save()}>', '<button onClick={save}>', '<button click={save}>'], answer: 1, why: '이름만 넣어야 누를 때 실행됩니다.' },
    word: { ask: '누르면 알림이 뜨게 하세요.', code: "<button ⟦onClick⟧={() ⟦=>⟧ ⟦alert⟧('저장')}>저장</button>", extra: ['click'] },
    line: { ask: '글자가 "인사"이고, 누르면 hello를 실행하는 버튼을 써 보세요.', answer: '<button onClick={hello}>인사</button>', hint: '<button _______={hello}>인사</button>' },
  },
  live: [
    {
      mission: '"안녕하세요"를 다른 말로 바꾸고 버튼을 눌러 보세요.',
      code: `export default function App() {
  return (
    <button onClick={() => alert('안녕하세요')}>
      누르기
    </button>
  )
}
`,
      solution: `export default function App() {
  return (
    <button onClick={() => alert('점심 먹으러 가요')}>
      누르기
    </button>
  )
}
`,
      check: async ({ root, alerts, wait }) => {
        root.querySelector('button')?.click()
        await wait()
        return (Boolean(alerts[0]) && alerts[0] !== '안녕하세요') || 'alert 괄호 안의 글자를 바꿔 보세요.'
      },
    },
    {
      mission: '버튼을 눌러도 아무 일이 없습니다. `<button>`에 `onClick={hello}`를 붙여 보세요.',
      code: `export default function App() {
  function hello() {
    alert('드디어 됐다')
  }

  return <button>누르기</button>
}
`,
      solution: `export default function App() {
  function hello() {
    alert('드디어 됐다')
  }

  return <button onClick={hello}>누르기</button>
}
`,
      check: async ({ root, alerts, wait }) => {
        if (alerts.length > 0) return '누르기도 전에 실행됐습니다. hello 뒤의 괄호 ()를 지워 보세요.'
        root.querySelector('button')?.click()
        await wait()
        return alerts.length === 1 || '<button 뒤에 한 칸 띄우고 onClick={hello}를 써 보세요.'
      },
    },
  ],
}
