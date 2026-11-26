import { useState } from 'react'
import { NEWS_URL } from '../config.js'
import useFetch from '../hooks/useFetch.js'
import { NewsContext } from './NewsContext'
const MANUAL_STORIES_KEY = 'manual_stories'
export default function NewsProvider({ children }) {
  const { data, loading } = useFetch(NEWS_URL)
  const [listOfStories, setListOfStories] = useState(() => {
    const saved = localStorage.getItem(MANUAL_STORIES_KEY)
    return saved ? JSON.parse(saved) : []
  })
  const stories = [...listOfStories, ...(data?.articles ?? [])]
  const addStory = (story) => {
    setListOfStories((prev) => {
      const updated = [story, ...prev]
      localStorage.setItem(MANUAL_STORIES_KEY, JSON.stringify(updated))
      return updated
    })
  }
  return <NewsContext.Provider value={{ stories, loading, addStory }}>
    {children}
  </NewsContext.Provider>
}
