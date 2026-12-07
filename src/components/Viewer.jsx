import React from 'react'
import './Viewer.css'
import { getEmotionImage } from '../util/getEmotionImage'
import { emotionList } from '../util/constants'

const Viewer = ({ emotionId, content }) => {

  const emotionItem = emotionList.find(
    (item) => Number(item.emotionId) === Number(emotionId)
  )

  return (
    <div className="Viewer">

      <section className="viewer-section emotion-section">

        <h4>오늘의 감정</h4>

        <div
          className={`emotion-img-wrapper emotion-img-wrapper-${emotionId}`}
        >
          <img
            src={getEmotionImage(Number(emotionId))}
            alt={emotionItem?.emotionName || "오늘의 감정"}
          />

          <div className="emotion-name">
            {emotionItem?.emotionName}
          </div>

        </div>

      </section>

      <section className="viewer-section diary-content-section">

        <h4>오늘의 일기</h4>

        <div className="content-wrapper">
          <p>{content}</p>
        </div>

      </section>

    </div>
  )
}

export default Viewer