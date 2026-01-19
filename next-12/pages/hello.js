import styles from '../styles/Home.module.css'

export default function Home() {
return(
    <main className={styles.main}>
    <h1 className={styles.title}>
      Welcome to <a href="https://nextjs.org">HEllo.js!</a>
    </h1>

    <p className={styles.description}>
      <code className={styles.code}>pages/hello.js</code>
    </p>

    <div className={styles.grid}>
      
        <p>This is HEllo page.</p>

</div>
      </main>
)

}