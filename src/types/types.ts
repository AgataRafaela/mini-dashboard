export type Transaction = {
  id: string
  date: string
  description: string
  type: 'IN' | 'OUT'
  amount: number
}

export type BankingContextType = {
  balance: number
  transactions: Transaction[]
  addTransaction: (t: Transaction) => void
}
