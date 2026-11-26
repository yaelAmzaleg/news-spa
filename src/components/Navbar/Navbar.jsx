import styles from './Navbar.module.css'

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
 return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <button type="button" className={styles.button} onClick={() => onNavigate('home')}>Home</button>
        <button type="button" className={styles.button} onClick={() => onNavigate('create')}>Create Story</button>
      </nav>
    </header>
  )
  return null
}
