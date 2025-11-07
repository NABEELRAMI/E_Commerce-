import React, { useState } from 'react';
import { SiGmail } from "react-icons/si";
import AOS from 'aos';

const Footer = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    password: ''
  });

  const [submitMessage, setSubmitMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success'); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { fullName, email, subject, message, password } = formData;

    if (fullName && email && subject && message && password) {
      setToastType('success');
      setSubmitMessage(`✅ مرحبًا ${fullName}، تم إرسال رسالتك بنجاح!`);
    } else {
      setToastType('error');
      setSubmitMessage('⚠️ الرجاء تعبئة جميع الحقول');
    }

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <>
      {/* Toast من يمين الشاشة */}
      {showToast && (
        <div
          className={`fixed top-5 right-5 px-6 py-3 rounded shadow-lg z-50 animate-slide-in-center
            ${toastType === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
        >
          {submitMessage}
        </div>
      )}

      <footer className="bg-gray-50 text-white py-12 px-6" data-aos="fade-up" id='contact'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* معلومات التواصل */}
          <div>
            <h2 className="text-3xl font-bold mb-4 text-black">Get in Touch</h2>

            <div className="mb-6 flex">
              <span className="text-2xl mt-3 mr-3">📍</span>
              <div>
                <h1 className="text-xl font-bold text-black mb-1">Visit Our Store</h1>
                <div className="text-gray-700 text-sm">
                  <p>123 Fashion Avenue</p>
                  <p>New York, NY 10001</p>
                  <p>United States</p>
                </div>
              </div>
            </div>

            <div className="mb-6 flex">
              <span className="text-2xl mt-3 mr-3">📞</span>
              <div>
                <h1 className="text-xl font-bold text-black mb-1">Call Us</h1>
                <div className="text-gray-700 text-sm">
                  <p>+962785666588</p>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>

            <div className="mb-6 flex">
              <span className="text-2xl mt-3 mr-3 text-red-500"><SiGmail /></span>
              <div>
                <h1 className="text-xl font-bold text-black mb-1">Email Us</h1>
                <div className="text-gray-700 text-sm">
                  <p>nabeelaltamari48@gmail.com</p>
                  <p>shopstyle@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* نموذج الرسالة */}
          <div>
            <h2 className="text-3xl font-bold text-black mb-4">Send Us a Message</h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="font-bold text-black block">
                Full Name
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border-none focus:outline-none"
                  required
                />
              </label>

              <label className="font-bold text-black block">
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border-none focus:outline-none"
                  required
                />
              </label>

              <label className="font-bold text-black block">
                Subject
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border-none focus:outline-none"
                  required
                />
              </label>

              <label className="font-bold text-black block">
                Message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border-none focus:outline-none"
                  rows="4"
                  required
                ></textarea>
              </label>

              <label className="font-bold text-black block">
                Password
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border-none focus:outline-none"
                  required
                />
              </label>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-2 px-6 rounded cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
