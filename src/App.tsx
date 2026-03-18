import { useState } from "react";
import AuthLayout from "./layouts/AuthLayout";
import { AccountTypeStep } from "./features/signup/AccountType";
import { OtpPhoneStep } from "./features/signup/OtpPhone";
import { OtpCodeStep } from "./features/signup/OtpCode";
import { NameStep } from "./features/signup/Name";
import { PasswordStep } from "./features/signup/Password";

export type AccountType = "personal" | "business";

export type SignupData = {
  accountType: AccountType;
  countryCode: string;
  phone: string;
  otp: string;
  otpVerified: boolean;
  firstName: string;
  lastName: string;
  password: string;
  email: string;
};

const initialData: SignupData = {
  accountType: "personal",
  countryCode: "+1",
  phone: "",
  otp: "",
  otpVerified: false,
  firstName: "",
  lastName: "",
  password: "",
  email: "john@example.com",
};

type StepId = 1 | 2 | 3 | 4 | 5;

export default function App() {
  const [step, setStep] = useState<StepId>(1);
  const [data, setData] = useState<SignupData>(initialData);

  function goTo(next: StepId) {
    setStep(next);
  }

  function reset() {
    setData(initialData);
    setStep(1);
  }

  return (
    <AuthLayout stepIndex={step} showProgress={step !== 1} stepKey={step}>
      {step === 1 ? (
        <AccountTypeStep
          value={data.accountType}
          onChange={(accountType) => setData((d) => ({ ...d, accountType }))}
          onBack={null}
          onNext={() => goTo(2)}
        />
      ) : null}

      {step === 2 ? (
        <OtpPhoneStep
          countryCode={data.countryCode}
          phone={data.phone}
          onBack={() => goTo(1)}
          onNext={({ countryCode, phone }) => {
            setData((d) => ({
              ...d,
              countryCode,
              phone,
              otp: "",
              otpVerified: false,
            }));
            goTo(3);
          }}
        />
      ) : null}

      {step === 3 ? (
        <OtpCodeStep
          otp={data.otp}
          onBack={() => goTo(2)}
          onChangeOtp={(otp) => setData((d) => ({ ...d, otp }))}
          onVerified={() => {
            setData((d) => ({ ...d, otpVerified: true }));
            goTo(4);
          }}
        />
      ) : null}

      {step === 4 ? (
        <NameStep
          firstName={data.firstName}
          lastName={data.lastName}
          onBack={() => goTo(3)}
          onNext={({ firstName, lastName }) => {
            setData((d) => ({ ...d, firstName, lastName }));
            goTo(5);
          }}
        />
      ) : null}

      {step === 5 ? (
        <PasswordStep
          password={data.password}
          accountType={data.accountType}
          email={data.email}
          firstName={data.firstName}
          lastName={data.lastName}
          phone={data.phone}
          onBack={() => goTo(4)}
          onComplete={(password) => setData((d) => ({ ...d, password }))}
          onGoToDashboard={reset}
        />
      ) : null}
    </AuthLayout>
  );
}
