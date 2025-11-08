import React from 'react'
import './Home.css'
import Navbar from '../components/Navbar/Navbar'
import hero_banner from '../assets/hero_banner.jpg'
import hero_title from '../assets/hero_title.png'
import play_icon from '../assets/play_icon.png'
import info_icon from '../assets/info_icon.png'
import Titilecard from '../components/Navbar/Titilecards/Titilecard '
import Footer from '../components/Navbar/Footer/Footer'
import './../components/Navbar/Titilecards/Titilecard.css'

const Home = () => {
  return (
    <div className='home' >
      
    < Navbar/>
    <div className="hero">
      <img src={hero_banner} alt=""   className='banner-img' />
      <div className="hero-caption">
          <img src={hero_title} alt=""  className='caption-img'  />
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente cupiditate voluptatum sunt inventore at dolorem culpa modi vero voluptate facilis unde hic id delectus asperiores ipsum quos laborum reprehenderit sed error quia, ipsam repellendus beatae nisi. Asperiores cumque ullam quasi?</p>
          <div className="hero-btns">
            <button className='btn'  ><img src={play_icon} alt="" />Play</button>
            <button className='btn dbtn ' ><img src={info_icon} alt="" /> More Info</button>
          </div>
          <Titilecard />

      </div>

    </div>

        <div className="more-cards">
          <Titilecard   title={"Blockbuster-Movie"}  />
          <Titilecard   title={"Only On Netfix"}  />
          <Titilecard   title={"Upcoming"}  />
          <Titilecard   title={"Top Pics For You"}  />
        </div>
        <Footer/>
    </div>
  ) 
}

export default Home
