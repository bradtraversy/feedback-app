import { useContext } from 'react'
import FeedbackContext from '../context/FeedbackContext'

function FeedbackStats() {
  const { feedback, filter, setFilter } = useContext(FeedbackContext)

  const openCount = feedback.filter((item) => item.status === 'open').length
  const resolvedCount = feedback.filter((item) => item.status === 'resolved').length

  const filteredFeedback =
    filter === 'all'
      ? feedback
      : filter === 'open'
      ? feedback.filter((item) => item.status === 'open')
      : feedback.filter((item) => item.status === 'resolved')

  const filteredCount = filteredFeedback.length

  const average =
    filteredFeedback.length === 0
      ? 0
      : filteredFeedback.reduce((acc, { rating }) => acc + rating, 0) / filteredFeedback.length

  return (
    <>
      <div className='feedback-stats'>
        <h4>{filteredCount} Reviews</h4>
        <h4>Average Rating: {average.toFixed(1).replace(/[.,]0$/, '')}</h4>
      </div>
      <div className='current-filter-info'>
        <h4>当前显示: {filteredCount} 条{filter === 'all' ? '（全部）' : filter === 'open' ? '（Open）' : '（Resolved）'}</h4>
      </div>
      <div className='filter-buttons'>
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({feedback.length})
        </button>
        <button
          className={`filter-btn ${filter === 'open' ? 'active' : ''}`}
          onClick={() => setFilter('open')}
        >
          Open ({openCount})
        </button>
        <button
          className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
          onClick={() => setFilter('resolved')}
        >
          Resolved ({resolvedCount})
        </button>
      </div>
    </>
  )
}

export default FeedbackStats
