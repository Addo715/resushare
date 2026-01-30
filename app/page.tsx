import Feature from '@/components/section/Feature'
import Footer from '@/components/section/Footer'
import Hero from '@/components/section/Hero'
import Navbar from '@/components/section/Navbar'
import ResumeTemplate from '@/components/section/ResumeTemplate'
import TrustedBrand from '@/components/section/TrustedBrand'


const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <TrustedBrand/>
      <Feature/>
      <ResumeTemplate/>
      <Footer/>
      
    </div>
  )
}

export default page
