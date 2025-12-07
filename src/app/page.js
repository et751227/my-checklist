'use client';
import { useState } from 'react'; // 1. 引入 React 的狀態管理工具

export default function Home() {
  // 2. 定義待辦事項的資料 (State)
  // 每個事項都有 id (編號), text (內容), completed (是否完成)
  const [todos, setTodos] = useState([
    { id: 1, text: '範例：一起整理玩具', completed: false },
    { id: 2, text: '範例：讀一本繪本', completed: false },
  ]);

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>
        🎈 和孩子一起做的決定清單
      </h1>
      
      {/* 輸入區 */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="我們要做什麼呢？" 
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          新增
        </button>
      </div>

      {/* 3. 清單顯示區：改成動態讀取 todos 資料 */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id} 
            style={{ padding: '10px', borderBottom: '1px solid #eee' }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
