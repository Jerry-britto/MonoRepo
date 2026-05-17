import { formatDate } from '@myapp/utils'
import './App.css'

function App() {

  return (
    <>
      <p>Hello {formatDate(new Date())}</p>
    </>
  )
}

export default App
