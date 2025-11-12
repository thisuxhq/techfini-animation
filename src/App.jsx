import './App.css'
import CardStackIllustration from './components/animations/home/hero/CardStackIllustration'
import LogoJunctionIllustration from './components/animations/home/hero/LogoJunctionIllustration'
import BackgroundGrid from './components/illustrations/BackgroundGrid'

function App() {
  

  return (
    <div className='w-screen min-h-screen bg-[#040604] flex flex-col'>
      <div className='w-full relative'>
        <CardStackIllustration />
        <LogoJunctionIllustration />
        <BackgroundGrid />
      </div>
      
    </div>
  )
}

export default App
