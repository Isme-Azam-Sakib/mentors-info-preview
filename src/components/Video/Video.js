"use client"
import React from 'react'
import styles from'./Video.module.css'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


const videos = [
  { id: 1, url: '/videos/5.mp4' },
  { id: 2, url: '/videos/5.mp4' },
  { id: 3, url: '/videos/5.mp4'},
  { id: 4, url: '/videos/5.mp4'},
  { id: 5, url: '/videos/5.mp4' },
];
const settings = {
    centerMode: true,
    centerPadding: '2%',
    slidesToShow: 3,
    slideToScroll:1,
    arrow:true,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };
function Video() {
    return (
        <div className='ic_container'>
          <div className='section_gap'>
            <div className={styles.video_container}>
              <h1>A Glance of Our Success Stories</h1>
              <Slider {...settings}>
              
                {videos.map(video => (
                  <div key={video.id} className={styles.video_slide}>
                     <div className={styles.grey_holder}>
                    <iframe
                      width="100%"
                      height="315"
                      src={video.url}
                      title={`video-${video.id}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                    </div>
                  </div>
                ))}
                
              </Slider>
            </div>
          </div>
        </div>
      );
    }
    
    export default Video;