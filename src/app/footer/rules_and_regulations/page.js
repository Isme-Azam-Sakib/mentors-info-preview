import React from 'react'
import RulesAndRegulations from '@/components/Footer/RulesAndRegulation/RulesAndRegulations'
import BreadcrumbBanner from '@/components/Breadcrumb/BreadcrumbBanner'

function page() {
  return (
    <>
    <BreadcrumbBanner title="Rules and Regulations"/>
    <div className='ic_container'><RulesAndRegulations/></div>
    </>
  )
}

export default page