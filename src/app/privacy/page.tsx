
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function PrivacyPage() {
    const [date, setDate] = useState('');

    useEffect(() => {
        setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Card className="bg-card/80 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="font-headline text-4xl text-gradient-primary">
            Privacy Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none dark:prose-invert light:prose">
          <p>Last updated: {date}</p>

          <h2>1. Introduction</h2>
          <p>
            Welcome to Teen13. We are committed to protecting your privacy and ensuring you have a positive experience on our website and in using our services. This Privacy Policy outlines our practices regarding the collection, use, and disclosure of your information.
          </p>
          
          <h2>2. Information We Collect</h2>
          <p>
            We collect information that you provide directly to us when you create an account, such as your email address, username, and password. We may also collect technical data, including your IP address and device information, for security and operational purposes. All gameplay and transaction data is recorded and linked to your account.
          </p>

          <h2>3. How We Use Your Information</h2>
          <div>
            <p>Your information is used to:</p>
            <ul>
              <li>Operate, maintain, and provide the features and functionality of the Service.</li>
              <li>Secure your account and prevent fraudulent activities.</li>
              <li>Process deposits and withdrawal requests.</li>
              <li>Communicate with you about your account or our services.</li>
            </ul>
            <p>We do not sell or share your personal information with third-party marketers.</p>
          </div>

          <h2>4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your information. However, no system is impenetrable, and we cannot guarantee the absolute security of our database, nor can we guarantee that the information you supply will not be intercepted while being transmitted to us over the Internet.
          </p>

          <h2>5. Your Responsibilities</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account password. If you believe your password has been compromised, please contact our support immediately.
          </p>
          
          <h2>6. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
