import styles from '../../styles/Home.module.css'

export default function Home() {
return(
    <main className={styles.main}>
    <h1 className={styles.title}>
      Welcome to <a href="https://nextjs.org">hello setting page of user specific!</a>
    </h1>

    <p className={styles.description}>
      <code className={styles.code}>pages/users/setting</code>
    </p>

    <div className={styles.grid}>
      
        <p>This is users setting page.</p>

</div>
      </main>
)

}