import { SocialLogo } from "social-logos";
import { useState  } from "react";
import styles from './Footer.module.css'

export default function Footer() {
    const [formData, setFormData] = useState({
        email: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target 
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Formular sendt", formData)
        alert("Tak for at tilmelde dig vores nyhedsbrev!")
        setFormData({email})
    }

  return (
    <div className={styles.footer}>
      <div className={styles.some}>
        <h3>Find os på social medier</h3>
        <div className={styles.someIcons}>
          <a href="https://www.instagram.com/" target="_blank">
            <SocialLogo icon="instagram" className={styles.icon} />
          </a>
          <a href="https://dk.pinterest.com/" target="_blank">
            <SocialLogo icon="pinterest" className={styles.icon} />
          </a>
          <a href="https://da-dk.facebook.com/" target="_blank">
            <SocialLogo icon="facebook" className={styles.icon} />
          </a>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h3>Gå aldrig glip af vores opskrifter</h3>
        <p>Tilmed dig vores nyhedsbrev</p>
        <input
          name="email"
          type="email"
          placeholder="Skriv din email her"
          value={formData.email}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <button type="submit" className={styles.button}>
          Tilmeld nyhedsbrev
        </button>
      </form>
    </div>
  );
}
