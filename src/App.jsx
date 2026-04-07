import './App.css'
import HelloWorld from './components/HelloWord'

function App() {
  return (
    <div className="App">
    <h1> Halo React!</h1>
    <p>Ini aplikasi pertama aku</p>
    <button>Klik aku!</button>

    {/* Panggil components yang baru dibuat disini */}
    
    <HelloWorld/>
    </div>
  )
}

export default App
