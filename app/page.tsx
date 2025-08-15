import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { WarningBanner } from '@/components/WarningBanner'
import { DepositInterface } from '@/components/DepositInterface'
import WithdrawInterface from '@/components/WithdrawInterface'
import { EducationalContent } from '@/components/EducationalContent'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <WarningBanner />
      <Header />
      <main>
        <Hero />
        <DepositInterface />
        <WithdrawInterface contractAddress="0x72186c65E581A525D828171A291cc607B3E4513D" />
        <EducationalContent />
      </main>
      <Footer />
    </div>
  )
}
