/* import { useState } from 'react'

type Priority = 'high' | 'medium' | 'low'

interface TaskInputProps {
  onAddTask: (text: string, priority: Priority) => void
}

function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = () => {
    if (text.trim()) {
      onAddTask(text.trim(), priority)
      setText('')
      setPriority('medium')
    }
  }

  return (
    <div className="task-input-container">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="What needs to be done?"
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>
      <button onClick={handleSubmit}>Add Task</button>
    </div>
  )
}

export default TaskInput

*/