import React, { useState } from 'react'
import Button from './Button'
import EmotionItem from './EmotionItem'
import { useNavigate } from 'react-router-dom'
import './Editor.css'

const emotionList = [
  {
    emotionId: 1,
    emotionName: "완전 좋음"
  },
  {
    emotionId: 2,
    emotionName: "좋음"
  },
  {
    emotionId: 3,
    emotionName: "그럭저럭"
  },
  {
    emotionId: 4,
    emotionName: "나쁨"
  },
  {
    emotionId: 5,
    emotionName: "완전 나쁨"
  },
]

const getStringedDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const Editor = ({ onSubmit }) => {
  const nav = useNavigate()

  const [input, setInput] = useState({
    createdDate: getStringedDate(new Date()),
    emotionId: null, // 수정: 초기 감정 선택 해제
    content: ""
  })

  const onChangeInput = (e) => {
    const { name, value } = e.target

    setInput((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const onClickEmotion = (emotionId) => {
    setInput((prev) => ({
      ...prev,
      emotionId
    }))
  }

  const onClickSubmit = () => {
    if (!input.createdDate) {
      alert('날짜를 선택해 주세요.')
      return
    }

    // 추가: 감정 선택 여부 확인
    if (input.emotionId === null) {
      alert('오늘의 감정을 선택해 주세요.')
      return
    }

    if (!input.content.trim()) {
      alert('일기 내용을 입력해 주세요.')
      return
    }

    const createdDate = new Date(
      `${input.createdDate}T00:00:00`
    ).getTime()

    if (Number.isNaN(createdDate)) {
      alert('올바른 날짜를 입력해 주세요.')
      return
    }

    onSubmit({
      ...input,
      createdDate
    })
  }

  return (
    <div className='Editor'>

      <section className="date-section">
        <h4>오늘의 날짜</h4>

        <input
          type="date"
          name="createdDate"
          value={input.createdDate}
          onChange={onChangeInput}
        />
      </section>

      <section className="emotion-section">
        <h4>오늘의 감정</h4>

        <div className="emotion-list-wrapper">
          {emotionList.map((item) => (
            <EmotionItem
              key={item.emotionId}
              {...item}
              isSelected={item.emotionId === input.emotionId}
              onClick={() => onClickEmotion(item.emotionId)}
            />
          ))}
        </div>
      </section>

      <section className="content-section">
        <h4>오늘의 일기</h4>

        <textarea
          name="content"
          value={input.content}
          onChange={onChangeInput}
          placeholder="오늘은 어땠나요?"
        />
      </section>

      <section className="button-section">
        <Button
          text="취소하기"
          onClick={() => nav(-1)}
        />

        <Button
          text="작성완료"
          type="POSITIVE"
          onClick={onClickSubmit}
        />
      </section>

    </div>
  )
}

export default Editor