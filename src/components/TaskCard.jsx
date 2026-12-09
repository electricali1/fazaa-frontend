import { Link } from 'react-router'
import { formatPrice, formatTime } from '../utils/format'
import './TaskCard.css'

function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task._id}`} className='task-card'>
      <span className='task-card-category'>{task.category.name}</span>
      <h3>{task.title}</h3>

      <p className='task-card-price'>{formatPrice(task.price, task.paymentType)}</p>

      <ul className='task-card-details'>
        <li>Time: {formatTime(task.estimatedTime)}</li>
        <li>Helpers needed: {task.workersNeeded}</li>
        <li>Area: {task.area}</li>
      </ul>

      <p className='muted'>Posted by {task.owner.username}</p>
    </Link>
  )
}

export default TaskCard
