import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";

export default function Home() {
  const router = useRouter();
  console.log(router);
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>
        Welcome to <a href="void()">Dynamic user data page</a>
      </h1>

      <p className={styles.description}>
        {/* <p>{router.query.userdata}</p> */}
        <code className={styles.code}>pages/{router.query.userdata}</code>
        {/* <code className={styles.code}>pages/users/'1243'</code> */}
      </p>

      <div className={styles.grid}>
        <p>This is users dynaimc pages.</p>
      </div>
    </main>
  );
}
