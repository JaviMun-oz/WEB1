import ContactFormPlaceholder from './components/ContactFormPlaceholder.jsx'
import ContactListPlaceholder from './components/ContactListPlaceholder.jsx'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Contact Desk home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>contact<span className="brand-light">desk</span></span>
        </a>
        <span className="topbar-note">A calmer way to keep in touch</span>
        <div className="avatar" aria-label="Account">JD</div>
      </header>
      <section className="welcome" id="home">
        <div>
          <p className="eyebrow">YOUR ADDRESS BOOK</p>
          <h1>People, remembered.</h1>
          <p className="welcome-copy">Keep the details that make staying in touch feel easy.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <span className="art-dot dot-one" /><span className="art-dot dot-two" />
          <span className="art-card"><span /><span /><span /></span><span className="art-spark">✳</span>
        </div>
      </section>
      <section className="workspace" aria-label="Contact workspace">
        <ContactFormPlaceholder /><ContactListPlaceholder />
      </section>
      <footer>Made for keeping good people close.</footer>
    </main>
  )
}

export default App
