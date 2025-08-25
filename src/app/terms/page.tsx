

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function TermsPage() {
    const [date, setDate] = useState('');

    useEffect(() => {
        setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Card className="bg-card/80 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="font-headline text-4xl text-gradient-primary">
            Terms & Conditions
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none dark:prose-invert light:prose">
          <p>Last updated: {date}</p>
          
          <h2>1. Agreement to Terms</h2>
          <p>
            By creating an account or using any of the services provided by Teen13 ("Service"), you agree to be bound by these Terms & Conditions ("Terms"). If you disagree with any part of the terms, you may not access the Service.
          </p>

          <h2>2. Accounts and Registration</h2>
          <p>
            You must be at least 18 years of age to create an account. You are responsible for providing accurate, complete, and current information. You are solely responsible for all activities that occur under your account and for safeguarding your password.
          </p>
          
          <h2>3. Real Money Gaming and Assumption of Risk</h2>
          <p>
            The Service involves real money gaming. By participating, you acknowledge and agree that you are doing so entirely at your own risk. You are solely responsible for any funds you deposit and for any and all losses you may incur. Teen13 is a platform for entertainment, and you are fully responsible for your own actions and decisions. We shall not be liable for any financial or other losses you may incur as a result of using the Service. You play at your own risk and on your own responsibility. We have no liability, and you waive any right to take legal action against us for any losses.
          </p>
          
          <h2>4. Prohibited Activities</h2>
          <div>
            <p>You agree not to engage in any of the following prohibited activities:</p>
            <ul>
              <li>Using the service for any illegal purpose or in violation of any local, state, national, or international law.</li>
              <li>Creating multiple accounts or using any automated means (bots, scripts) to interact with the service.</li>
              <li>Attempting to interfere with, compromise the system integrity or security, or decipher any transmissions to or from the servers running the Service.</li>
              <li>Engaging in any fraudulent activity, including but not limited to, money laundering or collusion with other players.</li>
            </ul>
          </div>

          <h2>5. Limitation of Liability and Indemnification</h2>
          <p>
            To the fullest extent permitted by applicable law, Teen13 shall not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service. You agree to defend, indemnify and hold harmless Teen13 and its employees from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney's fees), resulting from or arising out of your use and access of the Service.
          </p>
          
          <h2>6. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.
          </p>

          <h2>7. Governing Law</h2>
          <p>
             These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which our company is based, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
          </p>
          
          <h2>8. Changes to Terms</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms & Conditions on this page. It is your responsibility to review these Terms periodically.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
