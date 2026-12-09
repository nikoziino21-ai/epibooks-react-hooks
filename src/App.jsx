import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { ThemeContext } from './ThemeContext'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import fantasy from './data/fantasy.json'

const App = () => {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <MyNav />
      <Container as="main">
        <Welcome />
        <BookList books={fantasy} />
      </Container>
      <MyFooter />
    </ThemeContext>
  )
}

export default App
