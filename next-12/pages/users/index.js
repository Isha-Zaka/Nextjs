import styles from '../../styles/Home.module.css'

export default function Home() {
return(
    <main className={styles.main}>
    <h1 className={styles.title}>
      Welcome to <a href="https://nextjs.org">USers path root page!</a>
    </h1>

    <p className={styles.description}>
      <code className={styles.code}>pages/users</code>
    </p>

    <div className={styles.grid}>
      
        <p>This is users root page.</p>

</div>
      </main>
)

}