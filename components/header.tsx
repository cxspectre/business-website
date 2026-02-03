"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowRight } from "lucide-react"
import AnimatedLogo from "./animated-logo"

const Header = () => {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    // Scroll handler
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    // Video play observer
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-header-video-play') {
          const shouldPlay = (mutation.target as HTMLElement).getAttribute('data-header-video-play') === 'true'
          setShouldPlayVideo(shouldPlay)
        }
      })
    })

    const target = document.querySelector('[data-header-video-play]')
    if (target) {
      observer.observe(target, { attributes: true })
      setShouldPlayVideo(target.getAttribute('data-header-video-play') === 'true')
    }

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    // Set initial scroll state
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out 
      ${isMounted && isScrolled 
        ? "top-6 w-[85%] bg-white shadow-lg shadow-[#996475]/8 border border-[#cea7b1]/25" 
        : "top-8 w-[92%] bg-white backdrop-blur-md border border-[#cea7b1]/20"}
      rounded-2xl`}
    >
      <div className={`max-w-[90rem] mx-auto flex items-center justify-between transition-all duration-300
        ${isMounted && isScrolled ? "px-6 h-16" : "px-7 h-20"}`}>
        {/* Logo + nav on the left */}
        <div className="flex items-center gap-6 md:gap-8">
          <Link href="/" className="flex items-center shrink-0">
            <div className={`relative transition-all duration-300 ${isMounted && isScrolled ? "h-14 w-40" : "h-16 w-44"}`}>
              <AnimatedLogo className="w-full h-full" isScrolled={isMounted && isScrolled} shouldPlay={shouldPlayVideo} />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center">
            <div className={`flex items-center transition-all duration-300 ${isMounted && isScrolled ? "space-x-1" : "space-x-2"}`}>
              <NavLink href="/services" label="Services" isScrolled={isMounted && isScrolled} isActive={pathname === "/services"} />
              <NavLink href="/about" label="About" isScrolled={isMounted && isScrolled} isActive={pathname === "/about"} />
              <NavLink href="/thetanjaroom" label="TheTanjaRoom" isScrolled={isMounted && isScrolled} isActive={pathname === "/thetanjaroom"} />
            </div>
          </nav>
        </div>

        {/* Contact button - right side (desktop only) */}
        <Link
          href="/contact"
          className={`hidden md:flex transition-all duration-300 group shrink-0 font-medium items-center gap-2
            ${isMounted && isScrolled 
              ? "bg-[#5b3c46] hover:bg-[#996475] text-[#f4e4e9] px-4 py-1.5 text-[13px] rounded-full shadow-md hover:shadow-lg hover:shadow-[#996475]/25" 
              : "bg-[#5b3c46] hover:bg-[#996475] text-[#f4e4e9] px-5 py-2 text-sm rounded-full shadow-lg hover:shadow-xl hover:shadow-[#996475]/20"}`}
        >
          Contact
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        {/* Mobile Menu Button - right side */}
        <button
          className="md:hidden text-[#5b3c46] hover:text-[#996475] transition-colors p-2 -m-2 rounded-lg hover:bg-[#cea7b1]/10"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-white border border-[#cea7b1]/25 rounded-xl overflow-hidden shadow-lg shadow-[#996475]/8">
          <nav className="flex flex-col p-4 space-y-1">
            <MobileNavLink href="/services" label="Services" pathname={pathname} onClick={toggleMenu} />
            <MobileNavLink href="/about" label="About" pathname={pathname} onClick={toggleMenu} />
            <MobileNavLink href="/thetanjaroom" label="TheTanjaRoom" pathname={pathname} onClick={toggleMenu} />
            <Link
              href="/contact"
              className="mt-3 bg-[#5b3c46] hover:bg-[#996475] text-[#f4e4e9] px-4 py-2.5 rounded-full text-center text-sm font-medium flex items-center justify-center gap-2 group"
              onClick={toggleMenu}
            >
              Contact
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

const NavLink = ({ href, label, isScrolled, isActive }: { href: string; label: string; isScrolled: boolean; isActive?: boolean }) => {
  return (
    <Link 
      href={href} 
      className={`transition-all duration-300 relative group px-3 py-2 rounded-lg font-medium
        ${isScrolled ? "text-[13px]" : "text-sm"}
        ${isActive 
          ? "text-[#5b3c46] bg-[#cea7b1]/15" 
          : "text-gray-700 hover:text-[#996475] hover:bg-[#cea7b1]/10"}`}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#996475]/60 rounded-full" aria-hidden />
      )}
    </Link>
  )
}

const MobileNavLink = ({
  href,
  label,
  pathname,
  onClick,
}: {
  href: string
  label: string
  pathname: string
  onClick: () => void
}) => {
  const isActive = pathname === href
  return (
    <Link
      href={href}
      className={`font-medium transition-colors text-lg py-2.5 px-4 rounded-xl
        ${isActive ? "text-[#5b3c46] bg-[#cea7b1]/15" : "text-gray-800 hover:text-[#996475] hover:bg-[#cea7b1]/10"}`}
      onClick={onClick}
    >
      {label}
    </Link>
  )
}

export default Header
