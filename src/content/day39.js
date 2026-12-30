const app = ({ shown, empty = '{shown.length === 0 && <p>찾는 음식이 없습니다</p>}', foods = "['김밥', '참치김밥', '라면', '떡볶이']" }) => `import { useState } from 'react'

const foods = ${foods}

export default function App() {
  const [word, setWord] = useState('')
  ${shown}

  return (
    <>
      <input placeholder="음식 찾기" value={word} onChange={(e) => setWord(e.target.value)} />
      <ul>
        {shown.map((food) => <li key={food}>{food}</li>)}
      </ul>
      ${empty}
    </>
  )
}
`
const basic = 'const shown = foods.filter((food) => food.includes(word))'
const lower = 'const shown = foods.filter((food) => food.toLowerCase().includes(word.trim().toLowerCase()))'
const english = "['Milk', 'Butter Milk', 'Bread', 'Egg']"

export default {
  day: 39,
  title: '검색하기',
  goal: '글자를 쓰는 대로 목록이 줄어들게 합니다.',
  concepts: [
    {
      title: '검색은 입력창과 filter를 합친 것입니다',
      text: ['`food.includes(word)`는 "음식 이름에 이 글자가 들어 있어?"입니다. 빈칸은 모든 글자에 들어 있다고 보므로, 처음에는 전부 나옵니다.', '거른 목록은 저장하지 않고 계산합니다. 36일차에 배운 방법입니다.'],
      demo: app({ shown: basic }).trimEnd(),
    },
    {
      title: '영어는 대소문자를 맞춰서 비교합니다',
      text: ['`Milk`와 `milk`는 다른 글자입니다. 둘 다 `toLowerCase()`로 소문자로 바꾼 뒤 비교하면 됩니다. `trim()`은 실수로 친 앞뒤 빈칸을 없앱니다.'],
      demo: app({ shown: lower, foods: english }).trimEnd(),
    },
  ],
  cards: [
    { id: 'includes', ask: 'name에 word가 들어 있는지 물으려면?', formula: 'name⟦.includes⟧(word)', tip: 'includes = 들어 있어?' },
    { id: 'lower_case', ask: '대소문자를 무시하고 찾으려면?', formula: 'name⟦.toLowerCase()⟧.includes(word⟦.toLowerCase()⟧)', tip: '둘 다 소문자로 맞추기.' },
  ],
  quiz: {
    pick: { ask: "'떡볶이'.includes('볶')의 결과는?", options: ["'볶'", 'true', 'false'], answer: 1, why: '들어 있는지만 알려 주므로 true입니다.' },
    word: { ask: '이름에 word가 들어 있는 것만 남기세요.', code: 'users.⟦filter⟧((user) => user.⟦name⟧.⟦includes⟧(word))', extra: ['find', 'map'] },
    line: { ask: 'items에서 item.name에 word가 들어 있는 것만 남기는 코드를 써 보세요. 하나는 item이라고 부릅니다.', answer: 'items.filter((item) => item.name.includes(word))', hint: 'items.______((item) => item.name.________(word))' },
  },
  live: [
    {
      mission: '글자를 써도 목록이 그대로입니다. `shown`을 `word`가 들어 있는 음식만 남게 바꿔 보세요.',
      hint: basic,
      code: app({ shown: 'const shown = foods' }),
      solution: app({ shown: basic }),
      check: async ({ count, type }) => {
        if (count('li') !== 4) return '빈칸일 때는 네 가지가 모두 나와야 합니다.'
        await type('김밥')
        return count('li') === 2 || `"김밥"을 쓰면 2개가 나와야 하는데 ${count('li')}개입니다. filter와 includes를 써 보세요.`
      },
    },
    {
      mission: '`milk`라고 쓰면 아무것도 나오지 않습니다. 대소문자가 달라도 찾게 고쳐 보세요. 양쪽 모두 바꿔야 합니다.',
      hint: 'food.toLowerCase().includes(word.toLowerCase())',
      code: app({ shown: basic, foods: english }),
      solution: app({ shown: lower, foods: english }),
      check: async ({ count, type }) => {
        await type('milk')
        if (count('li') !== 2) return '"milk"를 쓰면 Milk와 Butter Milk가 나와야 합니다. food에 toLowerCase()를 붙여 보세요.'
        await type('BREAD')
        return count('li') === 1 || '"BREAD"로도 Bread를 찾아야 합니다. word에도 toLowerCase()를 붙여 보세요.'
      },
    },
    {
      mission: '검색을 처음부터 만들어 보세요. 글자를 쓰면 목록이 줄고, 하나도 없으면 `<p>찾는 음식이 없습니다</p>`가 나와야 합니다.',
      hint: `${basic}\n{shown.length === 0 && <p>찾는 음식이 없습니다</p>}`,
      code: app({ shown: '// 여기에 shown을 계산하는 코드\n  const shown = foods', empty: '{/* 여기에 없을 때 안내 */}' }),
      solution: app({ shown: basic }),
      check: async ({ count, text, type }) => {
        if (text().includes('없습니다')) return '처음에는 안내가 나오지 않아야 합니다.'
        await type('라')
        if (count('li') !== 1) return '"라"를 쓰면 라면 하나만 나와야 합니다.'
        await type('피자')
        return (count('li') === 0 && text().includes('없습니다')) || '"피자"를 쓰면 안내가 나와야 합니다.'
      },
    },
  ],
}
