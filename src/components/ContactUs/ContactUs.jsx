import './ContactUs.css';
import React, { useState } from 'react';
import msg_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png';

function ContactUs(){

    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "ad2ad6ef-dcc3-4dcd-bb5c-211afdb3935b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
    event.target.reset();
  };

    return(
        <div className="contact">
            <div className="contact-col">
                <h3>Send Us a Message<img src={msg_icon} alt=''/></h3>
                <p>We would love to hear from you! Whether you have questions, 
                    feedback, or just want to say hello, feel free to reach out 
                    to us using the form below.</p>
                    <ul>
                        <li><img src={mail_icon} alt=''/>nazirhussain212002@gmail.com</li>
                        <li><img src={phone_icon} alt=''/>+91 313 1234567</li>
                        <li><img src={location_icon} alt=''/>123 Main Street, New Delhi, India</li>
                    </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label>Name</label>
                    <input type="text" name="name" placeholder='Enter your name' required/>
                    <label>Phone</label>
                    <input type='tel' name='phone' placeholder='Enter your phone' required/>
                    <label>Your Message</label>
                    <textarea name='message' rows={5} placeholder='Type your message here...' required ></textarea>
                    <button  type='submit'>Send Message</button>
                    <span>{result}</span>
                </form>
                

            </div>

        </div>
    )


}

export default ContactUs