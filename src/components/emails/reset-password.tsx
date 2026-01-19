import * as React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
  Tailwind,
} from "@react-email/components"; // Need to install

// Interface for forgot password email props
interface ForgotPasswordEmailProps {
  firstName: string;
  userEmail: string;
  resetUrl: string;
}

const ForgotPasswordEmail = (props: ForgotPasswordEmailProps) => {
  const { firstName, userEmail, resetUrl } = props;
  return (
    <Html lang="en" dir="ltr">
      <Tailwind>
        <Head />
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white mx-auto px-[40px] py-[40px] rounded-[8px] max-w-[600px]">
            {/* Header */}
            <Section className="text-center mb-[32px]">
              <Text className="text-[24px] font-bold text-gray-900 m-0">
                Reset Your Password
              </Text>
            </Section>

            {/* Main Content */}
            <Section className="mb-[32px]">
              <Text className="text-[16px] text-gray-700 leading-[24px] mb-[16px]">
                Hello {firstName},
              </Text>

              <Text className="text-[16px] text-gray-700 leading-[24px] mb-[16px]">
                We received a request to reset the password for your account. If
                you made this request, click the button below to set a new
                password.
              </Text>

              <Text className="text-[16px] text-gray-700 leading-[24px] mb-[24px]">
                If you didn&apos;t request a password reset, you can safely
                ignore this email. Your password will remain unchanged.
              </Text>
            </Section>

            {/* Reset Button */}
            <Section className="text-center mb-[32px]">
              <Button
                href={resetUrl}
                className="bg-blue-600 text-white px-[32px] py-[12px] rounded-[6px] text-[16px] font-semibold no-underline box-border hover:bg-blue-700"
              >
                Reset Password
              </Button>
            </Section>

            {/* Security Notice */}
            <Section className="mb-[32px]">
              <Text className="text-[14px] text-gray-600 leading-[20px] mb-[12px]">
                <strong>Security tip:</strong> This link will expire in 24 hours
                for your security.
              </Text>

              <Text className="text-[14px] text-gray-600 leading-[20px]">
                If you&apos;re having trouble clicking the button, copy and
                paste the URL below into your web browser:
              </Text>

              <Text className="text-[14px] text-blue-600 break-all mt-[8px]">
                {resetUrl}
              </Text>
            </Section>

            <Hr className="border-gray-300 my-[24px]" />

            {/* Footer */}
            <Section>
              <Text className="text-[12px] text-gray-500 leading-[16px] m-0">
                This email was sent to {userEmail}. If you have any questions,
                please contact our support team.
              </Text>

              <Text className="text-[12px] text-gray-500 leading-[16px] mt-[12px] m-0">
                © {new Date().getFullYear()} Your Company Name. All rights
                reserved.
              </Text>

              <Text className="text-[12px] text-gray-500 leading-[16px] mt-[8px] m-0">
                123 Business Street, Suite 100, City, State 12345
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ForgotPasswordEmail;
