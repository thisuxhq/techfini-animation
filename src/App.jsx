import React from 'react'
import './App.css'
import CardStackIllustration from './components/animations/home/hero/CardStackIllustration'
import CheckoutMobileAnimation from './components/animations/home/hero/CheckoutMobileAnimation'
import LogoJunctionIllustration from './components/animations/home/hero/LogoJunctionIllustration'
import UPIPaymentIllustration from './components/animations/home/hero/UPIPaymentIllustration'
import BackgroundGrid from './components/illustrations/BackgroundGrid'

function App() {

  return (
    <div id='page' className='min-h-screen w-screen overflow-clip h-auto flex flex-col'>

      <div id='hero-section' className='w-full flex flex-col relative min-h-[1400px]'>
        {/* Hero Section illustration */}
        <div className='w-full relative scale-[calc(34%)] md:scale-50 lg:scale-100'>

            {/* Illustration components */}
            <div className='relative z-10 w-[1370px] h-[586px] left-[calc(51.25vw)] -translate-x-1/2 top-[337px]'>
              <CardStackIllustration />
              <CheckoutMobileAnimation />
              <UPIPaymentIllustration />
              <LogoJunctionIllustration />
            </div>
          
          <BackgroundGrid />
        </div>
        
      </div>
    </div>
  )
}

export default App
