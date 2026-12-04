import React from 'react'
import './Viewer.css'
import { getEmotionImage } from '../util/getEmotionImage'

const Viewer = ({ emotionId, content }) => {
  return (
    <div className="Viewer">

      <section className="viewer-section">
        <h4>오늘의 감정</h4>

        <div className="emotion-img-wrapper">
          <img
            src={getEmotionImage(Number(emotionId))}
            alt="오늘의 감정"
          />
        </div>
      </section>

      <section className="viewer-section">
        <h4>오늘의 일기</h4>

        <div className="content-wrapper">
          <p>{content}</p>
        </div>
      </section>

    </div>
  )
}

export default Viewer