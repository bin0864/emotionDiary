import React, { useEffect, useState } from 'react'
import Button from './Button'
import EmotionItem from './EmotionItem'
import { useNavigate } from 'react-router-dom'
import { emotionList } from '../util/constants'
import { getStringDate } from '../util/getStringDate'
import './Editor.css'

const Editor = ({ initData, onSubmit }) => {
  const nav = useNavigate()

  const [input, setInput] = useState({
    createdDate: getStringDate(new Date()),
    emotionId: null,
    content: ""
  })

  // 기존 일기 데이터 불러오기
  useEffect(() => {
    if (initData) {
      setInput({
        ...initData,
        createdDate: getStringDate(
          new Date(initData.createdDate)
        )
      })
    }
  }, [initData])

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
          text={initData ? "수정완료" : "작성완료"}
          type="POSITIVE"
          onClick={onClickSubmit}
        />
      </section>

    </div>
  )
}

export default Editor