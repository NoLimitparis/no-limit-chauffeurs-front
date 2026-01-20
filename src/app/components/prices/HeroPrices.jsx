import styles from '@/app/styles/prices/hero-prices.module.css';
import { getTranslations } from 'next-intl/server';
import { Noto_Serif_Display, Montserrat } from 'next/font/google';

const noto = Noto_Serif_Display({
    subsets : ["latin"],
    weight : ['600'],
    style : ['italic']
});

const montserrat = Montserrat({
    subsets: ['latin'],
    weight : ['400']
});

export default async function HeroPrices() {

    const t = await getTranslations("PricesPage")

  return (
    <div className={styles.hero}>
        <div className={styles.title}>
                <h1 className={noto.className}>{t('title')}</h1>
                <span className={styles.separator}></span>
                <p className={montserrat.className}>{t('subtitle')}</p>
            </div>
    </div>
  )
}
