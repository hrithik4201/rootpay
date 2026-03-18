import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { faShield } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex items-center justify-between gap-4 py-2"
      style={{ fontSize: "14px" }}
    >
      <div
        style={{
          fontFamily: '"Rubik", Arial, sans-serif',
          fontWeight: 400,
          color: "#717680",
          lineHeight: "1.4",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: '"Rubik", Arial, sans-serif',
          fontWeight: 500,
          color: "#181D27",
          lineHeight: "1.4",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function ShieldCheckOutlinedIcon({ color }: { color: string }) {
  return (
    <FontAwesomeIcon
      icon={faShield}
      style={{ color }}
      className="size-4!"
    />
  )
}

export default function SignupSuccessModal({
  open,
  onGoToDashboard,
  accountType,
  maskedEmail,
  firstName,
  lastName,
  phone,
}: {
  open: boolean;
  onGoToDashboard: () => void;
  accountType: "personal" | "business";
  maskedEmail: string;
  firstName: string;
  lastName: string;
  phone: string;
}) {
  return (
    <Modal open={open} onClose={() => {}}>
      <div className="mx-auto max-w-[440px] text-center">
        <FontAwesomeIcon
          icon={faCircleCheck}
          className="size-12!"
          style={{ color: "#0054FD" }}
        />

        <div
          className="mt-4"
          style={{
            fontFamily: '"Open Sans", Arial, sans-serif',
            fontWeight: 600,
            fontSize: "24px",
            color: "#3F3E3F",
            lineHeight: "1.2",
          }}
        >
          You’re all set!
        </div>

        <div
          className="mt-1"
          style={{
            fontFamily: '"Open Sans", Arial, sans-serif',
            fontWeight: 400,
            fontSize: "14px",
            color: "#565656",
            lineHeight: "1.4",
          }}
        >
          Here’s a quick summary of your account details
        </div>

        <div
          className="mt-6 rounded-xl px-5 py-4 text-left"
          style={{ backgroundColor: "#F5F5F5" }}
        >
          <Row
            label="Account Type"
            value={accountType === "business" ? "Business" : "Personal"}
          />
          <Row label="Email" value={maskedEmail} />
          <Row
            label="Name"
            value={`${firstName || "John"} ${lastName || "Doe"}`}
          />
          <Row label="Mobile Number" value={phone || "9711677290"} />
        </div>

        <div
          className="mt-4 flex items-center justify-center gap-2"
          style={{
            fontFamily: '"Open Sans", Arial, sans-serif',
            fontWeight: 400,
            fontSize: "12px",
            color: "#565656",
          }}
        >
          <ShieldCheckOutlinedIcon color="#047647" />
          <span>Your account is secured with bank-grade security</span>
        </div>

        <div className="mt-6">
          <Button onClick={onGoToDashboard} className="w-2/3">
            Go To Dashboard
          </Button>
        </div>
      </div>
    </Modal>
  );
}

