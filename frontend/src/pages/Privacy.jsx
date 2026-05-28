import React from 'react'

export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">PRIVACY POLICY</h2>

      <p>At the ZUCT Lost &amp; Found System, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use this platform. By using this system, you agree to the terms outlined in this policy.</p>

      <h3 className="mt-4 font-semibold">Information We Collect</h3>
      <p><strong>Personal Information</strong> — We collect personal information such as your name, student ID, and email address when you register an account or submit a lost or found item report.</p>
      <p className="mt-2"><strong>Non-Personal Information</strong> — We may automatically collect non-personal data such as your browser type, device information, and pages visited to help us improve the platform's performance and usability.</p>

      <h3 className="mt-4 font-semibold">How We Use Your Information</h3>
      <p>We use the collected information to:</p>
      <ul className="list-disc ml-6 mt-2 space-y-1">
        <li>Allow you to post and manage lost or found item reports</li>
        <li>Verify your identity through secure login with JWT authentication</li>
        <li>Respond to inquiries and provide technical support</li>
        <li>Improve platform functionality and the overall user experience</li>
      </ul>

      <h3 className="mt-4 font-semibold">Uploaded Images</h3>
      <p>When you upload an image of a lost or found item, the file is stored on our server for the purpose of helping other students identify the item. Please do not upload images that contain sensitive personal information. Images may be removed by the original reporter or an administrator at any time.</p>

      <h3 className="mt-4 font-semibold">Data Security</h3>
      <p>We take reasonable measures to protect your information. Passwords are encrypted using industry-standard hashing before being stored. Authentication is handled via secure JSON Web Tokens (JWT). However, no method of data transmission over the internet is completely secure, and we cannot guarantee absolute security.</p>

      <h3 className="mt-4 font-semibold">Your Rights</h3>
      <p>You have the right to request access to, correction of, or deletion of your personal information and any item reports you have submitted. To make such a request, please contact us at the email provided below.</p>

      <h3 className="mt-4 font-semibold">Children's Information</h3>
      <p>This platform is intended for use by ZUCT students and staff only. It is not directed at children under the age of 13, and we do not knowingly collect personal information from them.</p>

      <h3 className="mt-4 font-semibold">Consent</h3>
      <p>By creating an account and using the ZUCT Lost &amp; Found platform, you consent to the terms outlined in this Privacy Policy.</p>

      <h3 className="mt-4 font-semibold">Updates to This Policy</h3>
      <p>We may update this Privacy Policy from time to time. Any changes will be reflected on this page. We encourage you to review this policy periodically.</p>

      <h3 className="mt-4 font-semibold">Contact Us</h3>
      <p>If you have any questions about this Privacy Policy, you can contact the developer:</p>
      <p className="mt-2">Name: Mwape Bwalya<br/>Email: bwalyamwape94@gmail.com</p>
    </div>
  )
}
