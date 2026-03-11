import './App.css'
import BowlerList from './BowlerList'

function Header()
{
  return(
    <>
      <h2>This application hosts the data for all bowlers in the league on the Marlins or the Sharks</h2>
    </>
  )
}

function App() {

  return (
    <>
      <Header />
      <BowlerList />
    </>
  )
}

export default App
