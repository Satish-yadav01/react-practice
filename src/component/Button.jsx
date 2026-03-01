import React, { useState } from 'react'
import '../css/Button.css'

function Button({ text, onClick }) {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
    if (onClick) {
      onClick()
    }
  }

  return (
    <button className="btn" onClick={handleClick}>
      {text} - Count: {count}
    </button>
  )
}

export default Button