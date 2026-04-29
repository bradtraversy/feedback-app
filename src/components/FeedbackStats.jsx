import { useContext } from 'react'
import FeedbackContext from '../context/FeedbackContext'

function FeedbackStats() {
  const { feedback, filter, setFilter } = useContext(FeedbackContext)

  const openCount = feedback.filter((item) => item.status === 'open').length
  const resolvedCount = feedback.filter((item) => item.status === 'resolved').length



  const average =
    feedback.length === 0
      ? 0
      : feedback.reduce((acc, { rating }) => acc + rating, 0) / feedback.length

  return (
    <>
      <div className='feedback-stats'>
        <h4>{feedback.length} Reviews</h4>
        <h4>Average Rating: {average.toFixed(1).replace(/[.,]0$/, '')}</h4>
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
