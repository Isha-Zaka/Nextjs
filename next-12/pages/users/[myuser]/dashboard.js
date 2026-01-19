import { useRouter } from "next/router";
import styles from "../../../styles/Home.module.css";

export default function Home() {
  const router = useRouter();
  return (
    <main className={styles.main}>
      <p className={styles.description}>
        <code className={styles.code}>pages{router.asPath}</code>
      </p>

      <div className={styles.grid}>
        <p>This is users dynamic user dashboard page.</p>
      </div>
    </main>
  );
}
