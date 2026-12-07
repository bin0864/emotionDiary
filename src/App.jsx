import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import ThemeToggle from './components/ThemeToggle'

import {
  createContext,
  useEffect,
  useReducer,
  useRef,
  useState
} from 'react'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()
export const ThemeContext = createContext()

const reducer = (state, action) => {
  let nextState

  switch (action.type) {
    case "INIT":
      return action.data

    case "CREATE":
      nextState = [action.data, ...state]
      break

    case "UPDATE":
      nextState = state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      )
      break

    case "DELETE":
      nextState = state.filter(
        (item) => String(item.id) !== String(action.id)
      )
      break

    default:
      return state
  }

  return nextState
}

function App() {

  // 테마 초기값 설정
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  const [data, dispatch] = useReducer(reducer, [])
  const idRef = useRef(0)
  const [isDataLoaded, setIsDataLoaded] = useState(false)

  // 테마 적용 및 저장
  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    localStorage.setItem('theme', theme)
  }, [theme])

  // 테마 변경
  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'dark' ? 'light' : 'dark'
    )
  }

  // 기존 일기 데이터 불러오기
  useEffect(() => {
    const storedData = localStorage.getItem('diary')

    if (!storedData) {
      idRef.current = 1
      setIsDataLoaded(true)
      return
    }

    try {
      const parsedData = JSON.parse(storedData)

      if (!Array.isArray(parsedData)) {
        idRef.current = 1
        setIsDataLoaded(true)
        return
      }

      let maxId = 0

      parsedData.forEach((item) => {
        if (Number(item.id) > maxId) {
          maxId = Number(item.id)
        }
      })

      idRef.current = maxId + 1

      dispatch({
        type: "INIT",
        data: parsedData
      })

      setIsDataLoaded(true)

    } catch (error) {
      console.error('일기 데이터 불러오기 실패:', error)
      idRef.current = 1
      setIsDataLoaded(true)
    }
  }, [])

  // 일기 데이터 저장
  useEffect(() => {
    if (isDataLoaded) {
      localStorage.setItem('diary', JSON.stringify(data))
    }
  }, [data, isDataLoaded])

  // 일기 생성
  const onCreate = (createdDate, emotionId, content) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        createdDate,
        emotionId,
        content
      }
    })
  }

  // 일기 수정
  const onUpdate = (id, createdDate, emotionId, content) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        emotionId,
        content
      }
    })
  }

  // 일기 삭제
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id
    })
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeToggle/>

      <DiaryStateContext.Provider value={data}>

        <DiaryDispatchContext.Provider
          value={{ onCreate, onUpdate, onDelete }}
        >

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/new' element={<New />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='/diary/:id' element={<Diary />} />
            <Route path='*' element={<NotFound />} />
          </Routes>

        </DiaryDispatchContext.Provider>

      </DiaryStateContext.Provider>

    </ThemeContext.Provider>
  )
}

export default App