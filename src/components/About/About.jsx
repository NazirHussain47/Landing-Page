import React from "react";
import './About.css';
import about_img from '../../assets/about.png'
import paly_icon from '../../assets/play-icon.png'

function About(){

    return(
    <div className="about">
        <div className="about-left">
            <img src={about_img} alt="" className="about-img"/>
            <img src={paly_icon} alt="" className="play-icon"/>

        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>This is all about the university because I could not be able to 
                copy the text content from the video.</p>
        </div>
    </div>
    )

}

export default About