'use client'

import { createContext, useContext, useState } from 'react'
import { BankingContextType, Transaction } from '@/types/types'

const BankingContext = createContext<BankingContextType | null>(null)

export function BankingProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState(12500)
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      date: '2026-02-01',
      description: 'Depósito inicial',
      type: 'IN',
      amount: 12500
    }
  ])

  function addTransaction(t: Transaction) {
    setTransactions(prev => [t, ...prev])

    setBalance(prev =>
      t.type === 'OUT' ? prev - t.amount : prev + t.amount
    )
  }

  return (
    <BankingContext.Provider
      value={{ balance, transactions, addTransaction }}
    >
      {children}
    </BankingContext.Provider>
  )
}

export function useBanking() {
  const ctx = useContext(BankingContext)
  if (!ctx) throw new Error('error')
  return ctx
}