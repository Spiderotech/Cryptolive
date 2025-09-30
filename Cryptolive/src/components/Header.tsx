import React, { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { FaWallet, FaBitcoin } from 'react-icons/fa'
import { FiMessageSquare } from 'react-icons/fi'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Cryptocurrencies', href: '/cryptocurrencies' },
  { name: 'Exchanges', href: '/exchanges' },
  { name: 'Prediction', href: '/prediction' },
]

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="absolute inset-x-0 top-3 z-50 ">
      <header className="mx-auto mt-2 w-[85%] rounded-3xl backdrop-blur-md border border-white/20 shadow-sm">
        <nav className="flex items-center justify-between px-4 py-3 md:px-6" aria-label="Global">
          {/* Logo */}
          <div className="flex items-center gap-2">
            
            <span className="text-lg font-semibold text-white">Cryptolive</span>
          </div>

          {/* Navigation */}
          <div className="hidden lg:flex gap-2 ">
            {navigation.map((item, i) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-4 py-1.5 text-sm font-medium rounded-full ${
                  i === 0
                    ? 'bg-white text-black shadow'
                    : 'text-white hover:bg-white/60'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Wallet + Icons */}
          <div className="hidden lg:flex items-center gap-3">
            
            <a
              href="/account"
              className="ml-2 px-4 py-1.5 rounded-full text-sm font-medium text-white  border shadow hover:brightness-110"
            >
              Login
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-black">Cryptolive</span>
            <button
              type="button"
              className="text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block rounded-lg px-4 py-2 text-gray-800 hover:bg-gray-100 font-medium"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/account"
              className="block mt-4 rounded-lg  px-4 py-2 text-white font-semibold text-center shadow hover:brightness-110"
            >
              Account
            </a>
          </div>
        </Dialog.Panel>
      </Dialog>
    </div>
  )
}

export default Header
