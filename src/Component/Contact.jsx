import React, { useState } from 'react'
import facebook from '../assets/facebook.png'
import instagram from '../assets/instagram.png'
import linkedin from '../assets/linkedin.png'
import Twitter from "../assets/twitter.png"
import iconsgithub from "../assets/iconsgithub.png"
import Lottie from 'lottie-react'
import contact from '../assets/Contact.json'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'

  const handleInputChange = (e) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      // EmailJS configuration
      const serviceId = 'service_s9xhds4' // Replace with your EmailJS service ID
      const templateId = 'template_b1ccyrj' // Replace with your EmailJS template ID
      const publicKey = 'SMke1ds8aZSW_WQWs' // Replace with your EmailJS public key

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_email: 'sagarkkmehta986@gmail.com',
        message: formData.message,
        reply_to: formData.email
      }
      console.log(templateParams)

      await emailjs.send(serviceId, templateId, templateParams, publicKey)

      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('Email sending failed:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id='contact' className='z-50 bg-gray-800 dark:bg-gray-950 relative py-10 px-5 md:px-0 transition-colors duration-300'>
      <div className='mb-16 max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
            <div className='md:w-1/2 mb-8 ml-2 md:mb-0'>
              <h2 className='text-3xl font-bold mb-3 text-red-500 dark:text-red-400'>Get in Touch</h2>
              <p className='mb-4 text-white/85 dark:text-gray-200'>I'm always open to new opportunities and collaboration. Feel free to reach out!</p>
              <div className='flex space-x-4'>
                <a href="https://www.facebook.com/S.Kusswaha" target='_blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={facebook} alt="" className='h-6 w-6'/></a>
                <a href="https://www.instagram.com/sagar_kush_019/" target='_blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={instagram} alt="" className='h-6 w-6'/></a>
                <a href="https://x.com/Sagar_Kushwahaa" target='_blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={Twitter} alt="" className='h-6 w-6'/></a>
                <a href="https://www.linkedin.com/in/sagar-kushwaha/" target='_blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={linkedin} alt="" className='h-6 w-6'/></a>
                <a href="https://github.com/Sagar-Kushwahaa" target='_blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={iconsgithub} alt="" className='h-6 w-6 '/></a>
              </div>
                <Lottie animationData={contact} className='mx-auto w-full max-w-[350px] lg:max-w-[500px]'/>
            </div>
            <form onSubmit={handleSubmit} className='w-full md:w-1/2 bg-gray-100 dark:bg-gray-800 rounded-lg border border-red-300 dark:border-red-600 shadow-lg shadow-red-500/20 p-5 sm:p-10 transition-colors duration-300'>
              <h3 className='text-gray-900 dark:text-white text-3xl font-bold mb-7'>Contact Me</h3>

              {submitStatus === 'success' && (
                <div className='mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded'>
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded'>
                  Failed to send message. Please try again or contact me directly.
                </div>
              )}

              <div className='mb-4'>
                <label htmlFor="name" className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Name</label>
                <input
                  type="text"
                  id='name'
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder='Full Name'
                  required
                  className='mt-1 p-2 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-red-300 dark:focus:border-red-500 focus:ring focus:ring-red-200 dark:focus:ring-red-800 focus:ring-opacity-50'
                />
              </div>
              <div className='mb-4'>
                <label htmlFor="email" className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Email</label>
                <input
                  type="email"
                  id='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder='Email'
                  required
                  className='mt-1 p-2 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-red-300 dark:focus:border-red-500 focus:ring focus:ring-red-200 dark:focus:ring-red-800 focus:ring-opacity-50'
                />
              </div>
              <div className='mb-4'>
                <label htmlFor="message" className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Message</label>
                <textarea
                  id='message'
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder='Enter Your Message'
                  required
                  rows={5}
                  className='mt-1 p-2 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-red-300 dark:focus:border-red-500 focus:ring focus:ring-red-200 dark:focus:ring-red-800 focus:ring-opacity-50'
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  isSubmitting
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
