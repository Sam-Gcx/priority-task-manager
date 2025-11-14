import { useDispatch, useSelector } from "react-redux"
import { TaskListWrapper, TaskItem } from "../styles/style"
import { toggleDone } from "../redux/tasksSlice"

const TaskList = () => {
  const dispatch = useDispatch()
  const { items, filter } = useSelector(state => state.tasks)
  const filtered = items.filter(task => {
    if (filter === 'Done') return task.done;
    if (filter === 'Not Done') return !task.done;
    return true
  })
  return (
    <TaskListWrapper>{filtered.map(task => (
      <TaskItem
        key={task.id}
        $done={task.done}    //注意这个地方把值通过自己定义的styled传给了样式
        onClick={() => dispatch(toggleDone(task.id))}
        data-testid='task-item'
      >
        {task.text}
      </TaskItem>
    ))}</TaskListWrapper>
  )
}
export default TaskList