import defaultNews from '../../assets/default-news.svg'
import styles from './NewsStory.module.css'

/**
 * @param {object} props
 * @param {string} props.author     - the writer or the source of the story
 * @param {string} props.title      - the title
 * @param {string|null} props.urlToImage - the image (null -> show the default image src/assets/default-news.svg)
 * @param {() => void} props.onClick - call it when the card is clicked
 */
export default function NewsStory({ author, title, urlToImage, onClick }) {
  const imageSrc = urlToImage || defaultNews
return (
<article className={styles.card} onClick={onClick}>
      <figure className={styles.media}>
        <img src={imageSrc} alt={title} className={styles.image} />
      </figure>
      <header className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.author}>{author}</p>
      </header>
    </article>
)
}
