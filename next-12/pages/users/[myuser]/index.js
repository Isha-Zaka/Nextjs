import { useRouter } from 'next/router';
import styles from '../../../styles/Home.module.css'

export default function Home() {
    const router = useRouter();
return(
    <main className={styles.main}>

    <p className={styles.description}>
    <code className={styles.code}>pages{router.asPath}</code>
    </p>
    {/* one way to do where i did strign interpolation */}
    <button onClick={(e)=> router.push(`/users/${router.query.myuser}/dashboard`)}> my dashboard</button>

{/* use pathname and set query*/}
<button onClick={(e)=> router.push({
    pathname: '[myuser]/settings',
    query: {myuser: router.query.myuser}
})}> my Settings</button>

    <div className={styles.grid}>
        <p>This is users denamic root page.</p>


        {/* if we dont want to push the page in history - then we use replace rather than push*/}
{/* e.g. if user logged in and go to dashboard , so we dont want to push it back to login if click back button */}


<button onClick={(e)=> router.replace(`/`)}> my home page</button>

<div>
    <button onClick={(e)=> router.reload()}> Reload</button>
</div>
</div>
      </main>
)

}