import React from "react";
import "./Hero.css";
import dark_arrow from "../../assets/dark-arrow.png";

function Hero() {

    return(
        <div className="hero container">
            <div className="hero-text">
                <h1>We Ensure better education for better world.</h1>
                <p>Our cutting-edge curriculam is disigned to empower students
                    with the knowledge and skills they need to excel in today's
                    rapidly evolving world.
                </p>
                <button className="btn">Explore More <img src={dark_arrow} ></img></button>
            </div>
        
        </div>
        
    )

}

export default Hero;