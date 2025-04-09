import React from 'react'
import PrivacyPolicy from '@/components/Footer/PrivacyPolicy/PrivacyPolicy'
import BreadcrumbBanner from '@/components/Breadcrumb/BreadcrumbBanner'

function page() {
  return (
    <>
    <BreadcrumbBanner title="Privacy Policy"/>
    <div className='ic_container'><PrivacyPolicy/></div>
    </>
  )
}

export default page