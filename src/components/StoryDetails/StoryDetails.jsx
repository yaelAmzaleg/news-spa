import styles from './StoryDetails.module.css'
import defaultNews from '../../assets/default-news.svg'
/**
 * @param {object} props
 * @param {{ title: string, author: string, description: string, content: string, urlToImage: string|null }} props.story
 */
export default function StoryDetails({ story }) {
  if(!story)
    return null;
const imageSrc = story.urlToImage || defaultNews

  return (
    <article className={styles.container}>
      <figure className={styles.media}>
        <img src={imageSrc} alt={story.title} className={styles.image} />
      </figure>

      <header className={styles.header}>
        <h1 className={styles.title}>{story.title}</h1>
        {story.author && <p className={styles.author}>{story.author}</p>}
      </header>

      <section className={styles.body}>
        {story.description && (
          <p className={styles.description}>{story.description}</p>
        )}
        {story.content && <p className={styles.content}>{story.content}</p>}
      </section>
    </article>
  )

}
