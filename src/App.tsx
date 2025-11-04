import './App.css'
import UseContextComp from './components/UseContextComp'
import UseStateComp from './components/UseStateComp'

function App() {


  return (
    <>
      <header>
        <h1>Hooks en React</h1>
      </header>
      <main>
        <section>
          <details>
            <summary>Use State</summary>
            <UseStateComp />
          </details>
        </section>
        <section>
          <details>
            <summary>Use Context</summary>
            <UseContextComp/>
          </details>
        </section>
      </main>
      <footer>
        <p>2025 - Hooks</p>
      </footer>
    </>
  )
}

export default App
