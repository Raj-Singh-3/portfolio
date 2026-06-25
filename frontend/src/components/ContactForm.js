import axios from 'axios'
import { createElement as h, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      await axios.post(`${API_BASE_URL}/api/mail/send`, form)
      alert('Verification mail sent! Please check your inbox.')
      setForm(initialForm)
    } catch (requestError) {
      setError(
        requestError.response?.data ||
          'Unable to send verification mail right now.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return h(
    'form',
    { className: 'contact-form', onSubmit: handleSubmit },
    h(
      'label',
      null,
      'Name',
      h('input', {
        type: 'text',
        name: 'name',
        value: form.name,
        onChange: handleChange,
        placeholder: 'Your name',
        required: true,
      }),
    ),
    h(
      'label',
      null,
      'Email',
      h('input', {
        type: 'email',
        name: 'email',
        value: form.email,
        onChange: handleChange,
        placeholder: 'you@example.com',
        required: true,
      }),
    ),
    h(
      'label',
      null,
      'Message',
      h('textarea', {
        name: 'message',
        value: form.message,
        onChange: handleChange,
        placeholder: 'Tell me about your project',
        rows: '6',
        required: true,
      }),
    ),
    error ? h('p', { className: 'form-error' }, error) : null,
    h(
      'button',
      { type: 'submit', disabled: isSubmitting },
      isSubmitting ? 'Sending...' : 'Send Message',
    ),
  )
}

export default ContactForm
