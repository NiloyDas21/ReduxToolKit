import './App.css'
import AddTodo from './components/AddTodo'
import Todo from './components/Todo'
import { Provider } from 'react-redux'
import { store } from './app/store'

function App() {

  return (
    <>
    <Provider store={store}>

    <h1 className="bg-gray-600">Learning Redux Toolkit</h1>
    <AddTodo/>
    <Todo/>

    </Provider>
    </>
  )
}

export default App
