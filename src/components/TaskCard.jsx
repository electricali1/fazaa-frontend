import { Link } from 'react-router'
import { formatPrice, formatTime } from '../utils/format'
import './TaskCard.css'

function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task._id}`} className='task-card'>
      <div className='task-card-top'>
        <span className='task-card-category'>{task.category.name}</span>
        {task.status === 'full' && <span className='task-card-full'>Full</span>}
      </div>
      <h3>{task.title}</h3>

      <p className='task-card-price'>{formatPrice(task.price, task.paymentType)}</p>

      <ul className='task-card-details'>
        {task.estimatedTime && <li>Time: {formatTime(task.estimatedTime)}</li>}
        <li>Helpers needed: {task.workersNeeded}</li>
        {task.area && <li>Area: {task.area}</li>}
      </ul>

      <p className='muted'>
        Posted by {task.owner.username}
        {task.owner.accountType === 'company' && (
          <span className='task-card-company'>Company</span>
        )}
      </p>
    </Link>
  )
}

export default TaskCard
