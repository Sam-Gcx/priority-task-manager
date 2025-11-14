import { Input, Button, Select, InputArea } from '../styles/style'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { addTask } from '../redux/tasksSlice'

const TaskInput = () => {
  const [done, setDone] = useState(false)
  const dispatch = useDispatch()
  const tasks = useSelector(state => state.tasks.items)
  const [text, setText] = useState('')

  const handleChange = (e) => {
    setText(e.target.value)
  }
  const handleAdd = () => {
    if (!text.trim()) return;
    const maxId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) : 0 //判断现有ID最大值
    const newId = maxId + 1;    //前端生成ID
    dispatch(addTask({ id: newId, text, done }))
    setText('')    //注意善后
    setDone(false)
  }
  return (
    <InputArea>
      <Input data-testid='task-input' value={text} onChange={handleChange} placeholder="Enter new task">
      </Input>
      <Select data-testid='status-select' value={done ? 'Done' : 'Not Done'} onChange={e => setDone(e.target.value === 'Done')}>
        <option value="Done">Done</option>
        <option value="Not Done">Not Done</option>
      </Select>
      <Button onClick={handleAdd}>
        Add
      </Button>
    </InputArea>
  )
}
export default TaskInput