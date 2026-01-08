import { useState } from 'react'
import './App.css'

function App() {
  const [todoList, setTodoList] = useState([
    {id: 0, content: '밥 먹기'}
    {id: 1, content: '코딩 공부하기'}
  ]);
  return(
    <>
      <ul>
        {todoList.map((todo) => (
          <li>{todoList[0].content}</li>
        ))}
        <li>{todoList[0].content}</li>
        <li>{todoList[1].content}</li>
      </ul>
    </>
  );
}

export default App
