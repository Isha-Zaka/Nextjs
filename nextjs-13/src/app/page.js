import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
     Hello from nextjs home page
     <Link href="/about"> about</Link>
     <Link href="/about/aboutcollege"> about College</Link>
     <Link href="/login"> Login</Link>
     <Link href="/study"> Study</Link>
    </main>
  )
}
