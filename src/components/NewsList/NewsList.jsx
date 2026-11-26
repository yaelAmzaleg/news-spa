// Step 5: NewsList - the list of all the stories (the home screen).
import { useContext } from 'react'
import { NewsContext } from '../../context/NewsContext'
import NewsStory from '../NewsStory/NewsStory'
import styles from './NewsList.module.css'

/**
 * Reads { stories, loading } with useContext(NewsContext).
 * @param {object} props
 * @param {(story: object) => void} props.onSelectStory - call it with the story whose card was clicked
 */
export default function NewsList({ onSelectStory }) {
  const { stories, loading } = useContext(NewsContext)

  if (loading) {
    return <p className={styles.loading}>Loading...</p>
  }
  return (
    <section className={styles.list}>
      {stories.map((story, index) => (
        <NewsStory
          key={story.url || `${story.title}-${index}`}
          author={story.author}
          title={story.title}
          urlToImage={story.urlToImage}
          onClick={() => onSelectStory(story)}
        />
      ))}
    </section>
  )
}