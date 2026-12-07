import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { DiaryDispatchContext, DiaryStateContext } from '../App'
import useTitle from '../hooks/useTitle'

const Edit = () => {
    const { id } = useParams()
    const nav = useNavigate()

    const data = useContext(DiaryStateContext)
    const { onDelete, onUpdate } = useContext(DiaryDispatchContext)

    const [curDiaryItem, setCurDiaryItem] = useState(null)

    // 브라우저 탭 제목 설정
    useTitle(`${id}번의 일기 수정하기`)

    useEffect(() => {
        const currentDiaryItem = data.find(
            (item) => String(item.id) === String(id)
        )

        if (!currentDiaryItem) {
            window.alert('존재하지 않는 일기입니다.')
            nav('/', { replace: true })
            return
        }

        setCurDiaryItem(currentDiaryItem)
    }, [id, data, nav])

    const onClickDelete = () => {
        if (window.confirm('일기를 정말 삭제할까요?')) {
            onDelete(id)
            nav('/', { replace: true })
        }
    }

    const onSubmit = (input) => {
        if (window.confirm('일기를 정말 수정할까요?')) {
            onUpdate(
                id,
                input.createdDate,
                input.emotionId,
                input.content
            )

            nav('/', { replace: true })
        }
    }

    if (!curDiaryItem) {
        return <div>데이터를 불러오는 중입니다.</div>
    }

    return (
        <div>
            <Header
                title="수정하기"
                leftChild={
                    <Button
                        onClick={() => nav(-1)}
                        text="< 뒤로가기"
                    />
                }
                rightChild={
                    <Button
                        onClick={onClickDelete}
                        text="삭제하기"
                        type="NEGATIVE"
                    />
                }
            />

            <Editor
                initData={curDiaryItem}
                onSubmit={onSubmit}
            />
        </div>
    )
}

export default Edit