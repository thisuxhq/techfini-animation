import './App.css'
import CardStackIllustration from './components/animations/home/hero/CardStackIllustration'
import CheckoutMobileAnimation from './components/animations/home/hero/CheckoutMobileAnimation'
import LogoJunctionIllustration from './components/animations/home/hero/LogoJunctionIllustration'
import BackgroundGrid from './components/illustrations/BackgroundGrid'

function App() {
  

  return (
    <div className='w-screen min-h-screen bg-[#040604] flex flex-col overflow-clip'>
      <div className='w-full relative'>
        <CardStackIllustration />
        <CheckoutMobileAnimation />
        <LogoJunctionIllustration />
        <BackgroundGrid />
      </div>
      
    </div>
  )
}

export default App
