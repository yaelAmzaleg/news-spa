// Step 7: CreateStory - form to add a manual story using useRef.
import { useContext, useRef, useState } from 'react'
import { NewsContext } from '../../context/NewsContext'
import styles from './CreateStory.module.css'

export default function CreateStory() {
  const { addStory } = useContext(NewsContext)
  const [successMessage, setSuccessMessage] = useState('')

  const titleRef = useRef(null)
  const authorRef = useRef(null)
  const descriptionRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    const title = titleRef.current.value
    const author = authorRef.current.value
    const description = descriptionRef.current.value
    const content = contentRef.current.value
    const file = imageRef.current.files?.[0]
    const urlToImage = file ? URL.createObjectURL(file) : null

    const newStory = {author,title,description,content,urlToImage}
    addStory(newStory)
    setSuccessMessage('Story created successfully!')
    titleRef.current.value = ''
    authorRef.current.value = ''
    descriptionRef.current.value = ''
    contentRef.current.value = ''
    imageRef.current.value = ''
    titleRef.current.focus()
  }
  return (
    <section className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <section className={styles.field}>
          <label htmlFor="story-title" className={styles.label}>Title </label>
          <input id="story-title" type="text" ref={titleRef} className={styles.input} />
        </section>
        <section className={styles.field}>
          <label htmlFor="story-author" className={styles.label}>Author</label>
          <input id="story-author" type="text" ref={authorRef} className={styles.input}/>
        </section>
        <section className={styles.field}>
          <label htmlFor="story-description" className={styles.label}>Description</label>
          <textarea id="story-description" ref={descriptionRef} className={styles.textarea}/>
        </section>
        <section className={styles.field}>
          <label htmlFor="story-content" className={styles.label}>Content</label>
          <textarea id="story-content" ref={contentRef} className={styles.textarea}/>
        </section>
        <section className={styles.field}>
          <label htmlFor="story-image" className={styles.label}>Image</label>
          <input id="story-image" type="file" accept="image/*" ref={imageRef} className={styles.fileInput}/>
        </section>
        <button type="submit" className={styles.submitButton}>Create Story</button>
      </form>
      {successMessage && (
        <p className={styles.successMessage}>{successMessage}</p>
      )}
    </section>
  )
}