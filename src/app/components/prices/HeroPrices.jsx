import styles from '@/app/styles/prices/hero-prices.module.css';
import { getTranslations } from 'next-intl/server';

export default async function HeroPrices() {

    const t = await getTranslations("PricesPage") 

  return (
    <div className={styles.hero}>
        <div className={styles.title}>
                <h1>{t('title')}</h1>
                <span className={styles.separator}></span>
                <p>{t('subtitle')}</p>
            </div>
    </div>
  )
}
