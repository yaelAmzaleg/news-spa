import { useState } from 'react'
import styles from './App.module.css'
import Navbar from './components/Navbar/Navbar'
import NewsList from './components/NewsList/NewsList'
import StoryDetails from './components/StoryDetails/StoryDetails'
import CreateStory from './components/CreateStory/CreateStory'

export default function App() {
  const [currentScreen,setCurrentScreen]=useState("home")
  const [selectedStory,setSelectedStory]=useState(null)
  function handleSelectStory(story) {
    setSelectedStory(story)
    setCurrentScreen('details')
  }
  return(
    <>
<Navbar onNavigate={setCurrentScreen}/>
<main className="app-main">
{currentScreen==="home" &&<NewsList onSelectStory={handleSelectStory} />}
{currentScreen==="details" && <StoryDetails story={selectedStory} />}
{currentScreen==="create" && <CreateStory />}
</main>
</>
  )
}
