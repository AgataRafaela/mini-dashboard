'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useBanking } from '@/context/BankingContext'
import styles from '@/styles/operation.module.scss'

export function OperationForm() {
  const { addTransaction } = useBanking()
  const router = useRouter()

  const [beneficiary, setBeneficiary] = useState('')
  const [amount, setAmount] = useState(0)

  function submit(e: React.FormEvent) {
    e.preventDefault()

    addTransaction({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      description: `Transferência para ${beneficiary}`,
      type: 'OUT',
      amount
    })

    router.push('/transactions')
  }

  return (
    <form onSubmit={submit} className={styles.form}>
  <label className={styles.label}>Beneficiário</label>
  <input
    className={styles.input}
    placeholder="Nome do beneficiário"
    value={beneficiary}
    onChange={e => setBeneficiary(e.target.value)}
  />

  <label className={styles.label}>Valor</label>
  <input
    className={styles.input}
    type="number"
    value={amount}
    onChange={e => setAmount(Number(e.target.value))}
  />

  <button className={styles.button}>Confirmar operação</button>
</form>

  )
}
