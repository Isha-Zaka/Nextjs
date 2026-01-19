import styles from '../styles/Home.module.css'

export default function Home() {
return(
    <main className={styles.main}>
    <h1 className={styles.title}>
      Welcome to <a href="https://nextjs.org">NEW.js!</a>
    </h1>

    <p className={styles.description}>
      <code className={styles.code}>pages/new.js</code>
    </p>

    <div className={styles.grid}>
      
        <p>This is NEW page.</p>

</div>
      </main>
)

}