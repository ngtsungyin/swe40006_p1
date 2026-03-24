import { useState, useEffect } from 'react'
import './App.css'
import TaskItem from './components/TaskItem'

interface Task {
  id: number
  text: string
  done: boolean
  priority: 'high' | 'medium' | 'low'
  day: string
}

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editingDay, setEditingDay] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [newTaskText, setNewTaskText] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState<'high' | 'medium' | 'low'>('medium')

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sleekweek')
    if (saved) {
      setTasks(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('sleekweek', JSON.stringify(tasks))
  }, [tasks])

  // Add task function
  const addTask = (day: string, text: string, priority: 'high' | 'medium' | 'low') => {
    if (!text.trim()) return
    const newTask: Task = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      priority,
      day
    }
    setTasks(prev => [...prev, newTask])
  }

  // Open modal
  const openAddModal = (day: string) => {
    setSelectedDay(day)
    setNewTaskText('')
    setNewTaskPriority('medium')
    setShowAddModal(true)
  }

  // Close modal and add task
  const closeAndAdd = () => {
    if (newTaskText.trim()) {
      addTask(selectedDay, newTaskText, newTaskPriority)
    }
    setShowAddModal(false)
  }

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const editTask = (id: number, newText: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ))
  }

  const getTasksForDay = (day: string) => {
    return tasks.filter(task => task.day === day)
  }

  const getLastWeekDates = (): Date[] => {
    const today = new Date()
    const lastWeekStart = new Date(today)
    lastWeekStart.setDate(today.getDate() - 7 - today.getDay() + 1)
    
    const dates: Date[] = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(lastWeekStart)
      date.setDate(lastWeekStart.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const weekDates = getLastWeekDates()

  return (
    <div className="app">
      <div className="header">
        <h1>SleekWeek</h1>
        <span className="bunny">🐰</span>
        <p className="subtitle">Weekly Planner</p>
      </div>

      <div className="week-view">
        {WEEK_DAYS.map((day, index) => {
          const dayTasks = getTasksForDay(day)
          const date = weekDates[index]
          const dateStr = date ? `${date.getMonth() + 1}/${date.getDate()}` : ''
          
          return (
            <div key={day} className="day-card">
              <div className="day-header">
                <h3>{day}</h3>
                <span className="date">{dateStr}</span>
                  <button 
                    className={`edit-day-btn ${editingDay === day ? 'active' : ''}`}
                    onClick={() => setEditingDay(editingDay === day ? null : day)}
                  >
                    {editingDay === day ? '✓ Done Editing' : '✏️ Edit Mode'}
                  </button>
              </div>
              
              <div className="tasks-list">
                {dayTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    onEdit={editTask}
                    isEditing={editingDay === day}
                  />
                ))}
                
                {dayTasks.length === 0 && (
                  <p className="empty-day">✨ No tasks yet</p>
                )}
              </div>
              
              <div className="add-task-button-container">
                <button 
                  className="add-task-btn"
                  onClick={() => openAddModal(day)}
                >
                  + Add Task
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="footer-stats">
        <p>🐣 {tasks.length} total tasks • {tasks.filter(t => t.done).length} completed</p>
      </div>

      {/* Modal Popup */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add Task to {selectedDay}</h3>
            
            <input
              type="text"
              placeholder="What needs to be done?"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && closeAndAdd()}
            />
            
            <label>Priority:</label>
            <select 
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value as 'high' | 'medium' | 'low')}
            >
              <option value="high">🔴 High Priority</option>
              <option value="medium">🟡 Medium Priority</option>
              <option value="low">🟢 Low Priority</option>
            </select>
            
            <div className="modal-buttons">
              <button onClick={closeAndAdd}>Add Task</button>
              <button onClick={() => setShowAddModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App