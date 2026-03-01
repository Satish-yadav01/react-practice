import React from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Button from './component/Button'
import Card from './component/Card'
// import Sidebar from './component/Sidebar'

const App = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Navbar />
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to My App</h1>
        <p>This is my first React app.</p>
        <p>React is a JavaScript library for building user interfaces.</p>
        <div style={{ margin: '20px 0' }}>
          <Button text="Click Me" onClick={() => alert('Button Clicked!')} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <Card title="Card Title" description="This is a description of the card." />
          <Card title="Card 2" description="Another beautiful card with hover effects." />
        </div>
      </div>
      {/* <Sidebar /> */}
    </div>
  )
}

export default App