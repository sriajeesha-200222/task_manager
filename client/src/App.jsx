import Dashboard from "./components/TaskList/Dashboard/Dashboard"
import TaskList from "./components/TaskList/TaskList"
import{BrowserRouter,Routes,Route} from "react-router-dom";
import Tasks from "./components/TaskList/Tasks/Tasks";
import Edit from "./components/TaskList/Edit/Edit";
import Login from "./components/Login/Login";

function App() {
 

  return (
    <>
          <BrowserRouter>
          <Routes>
           <Route path="/" element={<Login/>}/>
           <Route path="/login" element={<Login/>}/>
            <Route path="/tasks" element={<Tasks/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/edit/:id" element={<Edit/>}/>
            
            

            
          </Routes>
          </BrowserRouter>
          
     {}
    </>
  )
}

export default App
