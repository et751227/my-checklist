'use client'; // 這一行很重要，讓我們可以使用互動功能

export default function Home() {
  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      {/* 標題區 */}
      <h1 style={{ textAlign: 'center', color: '#333' }}>
        🎈 和孩子一起做的決定清單
      </h1>
      
      {/* 輸入區 (目前只是好看，還不能動) */}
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

      {/* 清單顯示區 */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
          範例：一起整理玩具
        </li>
        <li style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
          範例：讀一本繪本
        </li>
      </ul>
    </div>
  );
}
