import { useState } from 'react'

interface Task {
  id: number
  text: string
  done: boolean
  priority: 'high' | 'medium' | 'low'
  day: string
}

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, newText: string) => void
  isEditing: boolean
}

function TaskItem({ task, onToggle, onDelete, onEdit, isEditing }: TaskItemProps) {
  const [showEditPrompt, setShowEditPrompt] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const handleEdit = () => {
    setEditText(task.text)
    setShowEditPrompt(true)
  }

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim())
    }
    setShowEditPrompt(false)
  }

  const priorityColors = {
    high: '#ffcccc',
    medium: '#fff0cc',
    low: '#e6f3e6'
  }

  return (
    <>
      <div 
        className="task-item-container" 
        style={{ backgroundColor: priorityColors[task.priority] }}
      >
        <div className="task-row">
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
            className="task-checkbox"
          />
          
          <div className="task-text-wrapper">
            <span className={task.done ? 'task-done' : 'task-text'}>
              {task.text}
            </span>
          </div>
        </div>
        
        {isEditing && (
          <div className="task-actions-below">
            <button onClick={handleEdit} className="action-btn" title="Edit">✏️ Edit</button>
            <button onClick={() => onDelete(task.id)} className="action-btn" title="Delete">🗑️ Delete</button>
          </div>
        )}
      </div>

      {/* Edit Prompt Modal */}
      {showEditPrompt && (
        <div className="modal-overlay" onClick={() => setShowEditPrompt(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Task</h3>
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
            />
            <div className="modal-buttons">
              <button onClick={handleSaveEdit}>Save</button>
              <button onClick={() => setShowEditPrompt(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TaskItem