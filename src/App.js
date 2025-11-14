import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FilterBar from './components/FilterBar';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { Wrapper } from './styles/style';
import { loadTasks } from './redux/tasksSlice';

function App() {
  const dispatch = useDispatch();
  const{ loading, error, items} = useSelector(state=> state.tasks)
  useEffect(()=>{
    dispatch(loadTasks())
  },[dispatch, loadTasks])

  return (
    <Wrapper>
    <h1>Priority Task Manager</h1>
    {loading && <p>Loading tasks...</p>}
    {error && <p style={{color:'red'}}>Error: {error}</p>}
    <TaskInput/>
    <FilterBar/>
    <TaskList/>
    </Wrapper>
  );
}

export default App;
