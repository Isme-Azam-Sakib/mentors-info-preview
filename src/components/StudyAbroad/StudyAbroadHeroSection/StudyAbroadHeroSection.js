import React from 'react'
import styles from './StudyAbroadHeroSection.module.css'

function StudyAbroadHeroSection({title, description, image1}) {
  return (
    <div className={styles.education_top}>
    <div className={styles.right}>
        <img src={image1} alt="Image 1" className={styles.image1} />
    </div>
    <div className={styles.left}>
        <h1 className='fs_40'>{title}</h1>
        <p className='fs_18'>{description}</p>
    </div>
</div>
  )
}

export default StudyAbroadHeroSection