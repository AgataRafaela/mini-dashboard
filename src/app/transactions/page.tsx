'use client'

import { useBanking } from '@/context/BankingContext'
import styles from '@/styles/transactions.module.scss'

export default function Transactions() {
  const { transactions } = useBanking()

  return (
    <div className="container">
  <h2>Transações</h2>

  <div className={styles.list}>
    {transactions.map(t => (
      <div key={t.id} className={styles.item}>
        <span className={styles.description}>{t.description}</span>
        <span
          className={t.type === 'IN' ? styles.amountIn : styles.amountOut}
        >
          ${t.amount}
        </span>
      </div>
    ))}
  </div>
</div>
  )
}

