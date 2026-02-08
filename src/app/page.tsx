'use client'

import { useBanking } from '@/context/BankingContext'
import styles from '@/styles/dashboard.module.scss'

export default function Dashboard() {
  const { balance, transactions } = useBanking()

  return (
      <div className={`container ${styles.dashboard}`}>
      <div className={styles.header}>
        <h2>Dashboard</h2>
        <span className={styles.subtitle}>
          Visão geral da sua conta
        </span>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <span className={`material-icons ${styles.icon}`}>
            account_balance
          </span>

          <div className={styles.content}>
            <span className={styles.label}>Saldo disponível</span>
            <span className={styles.value}>
              ${balance.toFixed(2)}
            </span>
          </div>
        </div>

        <div className={styles.card}>
          <span className={`material-icons ${styles.icon}`}>
            receipt_long
          </span>

          <div className={styles.content}>
            <span className={styles.label}>Transações</span>
            <span className={styles.value}>
              {transactions.length}
            </span>
          </div>
        </div>

        <div className={styles.card}>
          <span className={`material-icons ${styles.icon}`}>
            verified_user
          </span>

          <div className={styles.content}>
            <span className={styles.label}>Status KYC</span>
            <span className={styles.value}>Verificado</span>
          </div>
        </div>
      </div>

      <div className={styles.transactionsPreview}>
        <h3>Últimas transações</h3>

        {transactions.slice(0, 3).map(t => (
          <div key={t.id} className={styles.transactionItem}>
            <span>{t.description}</span>
            <span className={t.type === 'IN' ? styles.in : styles.out}>
              ${t.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}