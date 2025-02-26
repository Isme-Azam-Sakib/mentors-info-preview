"use client"
import React from 'react'
import FeedbackForm from '@/components/Footer/FeedBackForm/FeedbackForm'
import BreadcrumbBanner from '@/components/Breadcrumb/BreadcrumbBanner'

function page() {
  return (
    <><BreadcrumbBanner title="FeedBack Query"/>
    <FeedbackForm/>
    </>
  )
}

export default page