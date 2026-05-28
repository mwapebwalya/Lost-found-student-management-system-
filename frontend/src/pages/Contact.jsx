import React from 'react'

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">CONTACT US</h2>
      <p>Welcome to the ZUCT Lost &amp; Found System. If you have any questions, encounter any issues while using the platform, or need help with a lost or found item report, feel free to reach out. We are here to help.</p>
      <p className="mt-3">This platform was developed to assist students and staff at the Zambia University College of Technology in reporting and recovering lost items on campus.</p>

      <h3 className="mt-4 font-semibold">Get in Touch</h3>
      <p>For all inquiries, please contact the developer directly via email:</p>
      <p className="mt-2"><strong>Email:</strong> bwalyamwape94@gmail.com</p>
      <p className="mt-2">We aim to respond within 24–48 hours.</p>

      <h3 className="mt-4 font-semibold">What You Can Contact Us For</h3>
      <ul className="list-disc ml-6 mt-2 space-y-1">
        <li>Issues with submitting a lost or found item report</li>
        <li>Problems with account registration or login</li>
        <li>Reporting bugs or technical problems on the platform</li>
        <li>Requesting removal of an incorrectly posted item</li>
        <li>General feedback or suggestions to improve the system</li>
      </ul>

      <h3 className="mt-4 font-semibold">Important Note</h3>
      <p>This platform was developed by Mwape Bwalya as a full-stack web development course project at the Zambia University College of Technology (ZUCT). It is intended for educational and institutional use within the university campus.</p>
    </div>
  )
}
