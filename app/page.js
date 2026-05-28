'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useCartStore } from '../store/cartStore'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Products from '../components/Products'
import CartSidebar from '../components/CartSidebar'
import OrderModal from '../components/OrderModal'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Toast from '../components/Toast'

export default function Home() {
  const [sarees, setSarees] = useState([])
  const [toast, setToast] = useState({ show: false, message: '' })

  useEffect(() => {
    useCartStore.persist.rehydrate()
    const fetchSarees = async () => {
      const { data } = await supabase.from('sarees').select('*').neq('in_stock', false)
      if (data) setSarees(data)
    }
    fetchSarees()
  }, [])

  const showToast = (message) => {
    setToast({ show: true, message })
    setTimeout(() => setToast({ show: false, message: '' }), 2500)
  }

  return (
    <>
      <Toast toast={toast} />
      <CartSidebar />
      <OrderModal showToast={showToast} />
      <Navbar />
      <Hero />
      <Products sarees={sarees} showToast={showToast} />
      <Contact showToast={showToast} />
      <Footer />
    </>
  )
}
