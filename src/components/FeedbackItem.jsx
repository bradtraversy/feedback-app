import { FaTimes, FaEdit, FaCheck, FaUndo } from 'react-icons/fa'
import { useContext } from 'react'
import PropTypes from 'prop-types'
import Card from './shared/Card'
import FeedbackContext from '../context/FeedbackContext'

function FeedbackItem({ item }) {
  const { deleteFeedback, editFeedback, toggleStatus } = useContext(FeedbackContext)

  const isResolved = item.status === 'resolved'

  return (
    <Card>
      <div className='num-display'>{item.rating}</div>
      <button onClick={() => deleteFeedback(item.id)} className='close'>
        <FaTimes color='purple' />
      </button>
      <button onClick={() => editFeedback(item)} className='edit'>
        <FaEdit color='purple' />
      </button>
      <button
        onClick={() => toggleStatus(item.id)}
        className='status-toggle'
        title={isResolved ? 'Reopen' : 'Resolve'}
      >
        {isResolved ? <FaUndo color='green' /> : <FaCheck color='purple' />}
      </button>
      <div className='text-display'>{item.text}</div>
      <div className={`status-badge ${item.status}`}>
        {item.status === 'resolved' ? 'Resolved' : 'Open'}
      </div>
    </Card>
  )
}

FeedbackItem.propTypes = {
  item: PropTypes.object.isRequired,
}

export default FeedbackItem
