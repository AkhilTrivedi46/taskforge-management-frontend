import { useState } from 'react'
import { Navigate,Routes,Route, BrowserRouter } from 'react-router-dom';
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import Home from './pages/Home';
import Login from './pages/Login';
// import Profile from './pages/Profile';
// import Register from './pages/Register';
// import TaskDetail from './pages/TaskDetail';
// import TaskList from './pages/TaskList';
// import CreateTask from './pages/CreateTask';


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/Login" replace />}/>

      {/* <Route path="/home" element={<Home/>}/> */}
      <Route path="/login" element={<Login/>}/>
      {/* <Route path="/profile" element={<Profile/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/task-detail" element={<TaskDetail/>}/>
      <Route path="/task-list" element={<TaskList/>}/>
      <Route path="/create-task" element={<CreateTask/>}/> */}

    </Routes>
    </BrowserRouter>
  );
}

export default App
