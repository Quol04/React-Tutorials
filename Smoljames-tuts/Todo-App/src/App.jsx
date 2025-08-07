import { useState } from 'react'
import Header from './components/Header.jsx'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'
import Tabs from './components/Tabs.jsx'



function App() {
  
  return (
    <>
      <Header />
      <Tabs />
      <TodoInput  />
      <TodoList  />
    </>
  )
}


export default App
