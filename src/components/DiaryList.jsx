import React, { useState } from 'react'
import './DiaryList.css'
import DiaryItem from './DiaryItem'
import Button from './Button'
import { useNavigate } from 'react-router-dom'

const DiaryList = ({ data = [] }) => {
  const nav = useNavigate()

  const [sortType, setSortType] = useState('latest')
  const [search, setSearch] = useState('')

  // 검색어 변경
  const onChangeSearch = (e) => {
    setSearch(e.target.value)
  }

  // 검색 필터링
  const getSearchedData = () => {
    if (search.trim() === '') {
      return data
    }

    return data.filter((item) =>
      item.content
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
  }

  // 정렬 방식 변경
  const onChangeSortType = (e) => {
    setSortType(e.target.value)
  }

  // 검색 결과 정렬
  const getSortedData = () => {
    return getSearchedData().toSorted((a, b) => {
      if (sortType === 'oldest') {
        return Number(a.createdDate) - Number(b.createdDate)
      } else {
        return Number(b.createdDate) - Number(a.createdDate)
      }
    })
  }

  const sortData = getSortedData()

  return (
    <div className="DiaryList">

      <div className="menu-bar">
        <select
          value={sortType}
          onChange={onChangeSortType}
        >
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
        </select>

        <Button
          text="새 일기 쓰기"
          type="POSITIVE"
          onClick={() => nav('/new')}
        />
      </div>

      <div className="search-bar">
        <input
          type="text"
          value={search}
          onChange={onChangeSearch}
          placeholder="검색어를 입력하세요"
        />
      </div>

      <div className="list-wrapper">
        {sortData.length === 0 ? (
          <div className="empty-message">
            {search.trim()
              ? "검색 결과가 없습니다"
              : "작성된 일기가 없습니다"}
          </div>
        ) : (
          sortData.map((item) => (
            <DiaryItem
              key={item.id}
              {...item}
            />
          ))
        )}
      </div>

    </div>
  )
}

export default DiaryList