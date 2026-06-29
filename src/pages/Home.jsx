import React from 'react'
import HeroSection from '../components/Hero'
import Products from '../components/Products'
import Offers from '../components/Offers'
import Support from '../components/Support'

export default function Home() {
    return (
        <>
            <HeroSection />
            <Offers />
            <Products />
            <Support />

        </>
    )
}
