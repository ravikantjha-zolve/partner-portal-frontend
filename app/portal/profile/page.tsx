"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePartnerSession } from "../../components/PartnerSession";
import { API_URL } from "../../config";
import BusinessPotential from "./BusinessPotential";
import Documents from "./Documents";
import {
  ACCOUNT_TYPE_OPTIONS,
  COUNTRY_OPTIONS,
  PARTNER_TYPE_OPTIONS,
  type Option,
} from "./options";

const TABS = ["1. Business details", "2. Business potential", "3. Documents"];


type AddressForm = {
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
};

type ProfileForm = {
  legalBusinessName: string;
  partnerCountry: string;
  partnerType: string;
  panNumber: string;
  cin: string;
  gstNumber: string;
  accountOwnerName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountType: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  contactSameAsOwner: boolean;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  registered: AddressForm;
  branchSameAsRegistered: boolean;
  branch: AddressForm;
};

const emptyAddress: AddressForm = {
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

const initialForm: ProfileForm = {
  legalBusinessName: "",
  partnerCountry: "",
  partnerType: "",
  panNumber: "",
  cin: "",
  gstNumber: "",
  accountOwnerName: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  accountType: "",
  ownerName: "",
  ownerEmail: "",
  ownerPhone: "",
  contactSameAsOwner: true,
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  registered: emptyAddress,
  branchSameAsRegistered: true,
  branch: emptyAddress,
};

// The partner as returned by GET /api/partner-portal/me (only what the form uses).
type ApiAddress = {
  is_registered: boolean;
  is_branch: boolean;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
};
type ApiPartner = {
  legal_business_name: string | null;
  country: string | null;
  partner_types: string[];
  pan_number: string | null;
  cin: string | null;
  gst_number: string | null;
  contacts: {
    contact_type: "OWNER" | "CONTACT";
    name: string;
    email: string;
    phone: string;
  }[];
  addresses: ApiAddress[];
  bank_detail: {
    account_owner_name: string;
    bank_name: string;
    account_number: string;
    ifsc_code: string;
    account_type: string;
  } | null;
};

const toAddress = (a?: ApiAddress): AddressForm =>
  a
    ? {
        line1: a.line1,
        line2: a.line2 ?? "",
        city: a.city,
        state: a.state,
        pincode: a.pincode,
        country: a.country || "India",
      }
    : emptyAddress;

// Fills the form with what is saved. Anything not saved stays empty.
function toForm(p: ApiPartner): ProfileForm {
  const owner = p.contacts.find((c) => c.contact_type === "OWNER");
  const contact = p.contacts.find((c) => c.contact_type === "CONTACT");
  const registered = p.addresses.find((a) => a.is_registered);
  const branch = p.addresses.find((a) => a.is_branch && !a.is_registered);
  return {
    ...initialForm,
    legalBusinessName: p.legal_business_name ?? "",
    partnerCountry: p.country ?? "",
    partnerType: p.partner_types[0] ?? "",
    panNumber: p.pan_number ?? "",
    cin: p.cin ?? "",
    gstNumber: p.gst_number ?? "",
    accountOwnerName: p.bank_detail?.account_owner_name ?? "",
    bankName: p.bank_detail?.bank_name ?? "",
    accountNumber: p.bank_detail?.account_number ?? "",
    ifscCode: p.bank_detail?.ifsc_code ?? "",
    accountType: p.bank_detail?.account_type ?? "",
    ownerName: owner?.name ?? "",
    ownerEmail: owner?.email ?? "",
    ownerPhone: owner?.phone ?? "",
    contactSameAsOwner: !contact,
    contactName: contact?.name ?? "",
    contactEmail: contact?.email ?? "",
    contactPhone: contact?.phone ?? "",
    registered: toAddress(registered),
    branchSameAsRegistered: !branch,
    branch: toAddress(branch),
  };
}

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#FF6B35] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400";

function Field({
  label,
  required,
  optional,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      {required && " *"}
      {optional && (
        <span className="ml-1 text-xs font-normal text-slate-400">
          (optional)
        </span>
      )}
      {children}
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  optional?: boolean;
  type?: string;
  disabled?: boolean;
}) {
  const { required, optional, type, disabled } = rest;
  return (
    <Field label={label} required={required} optional={optional}>
      <input
        type={type ?? "text"}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </Field>
  );
}

function SelectField({
  label,
  placeholder,
  value,
  options,
  onChange,
  required,
  disabled,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: Option[];
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <Field label={label} required={required}>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className={inputClass}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
      <h3 className="text-base font-medium text-slate-700">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function SameAsCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-500">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#FF6B35]"
      />
      {label}
    </label>
  );
}

function AddressFields({
  value,
  onChange,
}: {
  value: AddressForm;
  onChange: (value: AddressForm) => void;
}) {
  const set = (key: keyof AddressForm) => (v: string) =>
    onChange({ ...value, [key]: v });
  return (
    <>
      <TextField label="Address line 1" required value={value.line1} onChange={set("line1")} />
      <TextField label="Address line 2" value={value.line2} onChange={set("line2")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="City" required value={value.city} onChange={set("city")} />
        <TextField label="State" required value={value.state} onChange={set("state")} />
        <TextField label="Pincode" required value={value.pincode} onChange={set("pincode")} />
        <TextField label="Country" required value={value.country} onChange={set("country")} />
      </div>
    </>
  );
}

export default function ProfilePage() {
  const [tab, setTab] = useState(0);
  const [form, setForm] = useState<ProfileForm>(initialForm);
  const [loadError, setLoadError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const { phone } = usePartnerSession();

  // Load what the partner entered at sign-up, using the phone they logged in with.
  useEffect(() => {
    if (!phone) return;
    let cancelled = false;
    fetch(`${API_URL}/api/partner-portal/me?phone=${encodeURIComponent(phone)}`)
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (!res.ok) throw new Error(body?.message ?? "Could not load your details");
        if (!cancelled) {
          setForm(toForm(body.data));
          setLoadError("");
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setLoadError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [phone]);

  const set =
    <K extends keyof ProfileForm>(key: K) =>
    (value: ProfileForm[K]) =>
      setForm((prev) => ({ ...prev, [key]: value }));

  // Sends the form and the documents to the signup API. It is saved as a draft.
  const submitForm = async (files: Record<string, File | null>) => {
    const toApiAddress = (a: AddressForm, isRegistered: boolean) => ({
      is_registered: isRegistered,
      is_branch: !isRegistered,
      line1: a.line1,
      line2: a.line2,
      city: a.city,
      state: a.state,
      pincode: a.pincode,
      country: a.country,
    });
    const owner = {
      contact_type: "OWNER",
      name: form.ownerName,
      email: form.ownerEmail,
      phone: form.ownerPhone,
    };
    const data = {
      legal_business_name: form.legalBusinessName,
      country: form.partnerCountry,
      partner_types: form.partnerType ? [form.partnerType] : [],
      pan_number: form.panNumber,
      cin: form.cin,
      gst_number: form.gstNumber,
      contacts: form.contactSameAsOwner
        ? [owner]
        : [
            owner,
            {
              contact_type: "CONTACT",
              name: form.contactName,
              email: form.contactEmail,
              phone: form.contactPhone,
            },
          ],
      addresses: [
        toApiAddress(form.registered, true),
        toApiAddress(
          form.branchSameAsRegistered ? form.registered : form.branch,
          false,
        ),
      ],
      bank_detail: {
        account_owner_name: form.accountOwnerName,
        bank_name: form.bankName,
        account_number: form.accountNumber,
        ifsc_code: form.ifscCode,
        account_type: form.accountType,
      },
    };
    const body = new FormData();
    body.append("data", JSON.stringify(data));
    Object.entries(files).forEach(([type, file]) => {
      if (file) body.append(type, file);
    });
    try {
      const res = await fetch(`${API_URL}/api/partner-portal/signup`, {
        method: "POST",
        body,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const msg = json?.message;
        throw new Error(Array.isArray(msg) ? msg.join(", ") : msg ?? "Could not submit");
      }
      setSubmitMessage("");
    } catch (err) {
      setSubmitMessage((err as Error).message);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="flex flex-wrap justify-center gap-3">
        {TABS.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setTab(i)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
              tab === i
                ? "border-[#1E2A4A] bg-[#1E2A4A] text-white"
                : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {loadError && (
        <p className="mt-4 text-center text-sm text-red-500">{loadError}</p>
      )}

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        {tab === 0 ? (
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setTab(1);
            }}
          >
            <Section title="Business">
              <TextField
                label="Legal business name"
                required
                value={form.legalBusinessName}
                onChange={set("legalBusinessName")}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  label="Partner country"
                  required
                  placeholder="Select partner country"
                  value={form.partnerCountry}
                  options={COUNTRY_OPTIONS}
                  onChange={set("partnerCountry")}
                />
                {/* Greyed out for now. */}
                <SelectField
                  label="User type"
                  placeholder="Select user type"
                  value=""
                  options={[]}
                  disabled
                />
                <SelectField
                  label="Partner type"
                  required
                  placeholder="Select partner type"
                  value={form.partnerType}
                  options={PARTNER_TYPE_OPTIONS}
                  onChange={set("partnerType")}
                />
                <TextField label="PAN number" required value={form.panNumber} onChange={set("panNumber")} />
                <TextField label="CIN" optional value={form.cin} onChange={set("cin")} />
              </div>
              <TextField label="GST number" optional value={form.gstNumber} onChange={set("gstNumber")} />
            </Section>

            <Section title="Bank details">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Account owner name" value={form.accountOwnerName} onChange={set("accountOwnerName")} />
                <TextField label="Bank name" value={form.bankName} onChange={set("bankName")} />
                <TextField label="Account number" value={form.accountNumber} onChange={set("accountNumber")} />
                <TextField label="IFSC code" value={form.ifscCode} onChange={set("ifscCode")} />
              </div>
              <SelectField
                label="Account type"
                placeholder="Select account type"
                value={form.accountType}
                options={ACCOUNT_TYPE_OPTIONS}
                onChange={set("accountType")}
              />
            </Section>

            <Section title="Owner">
              <TextField label="Owner name" required value={form.ownerName} onChange={set("ownerName")} />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Owner email" required type="email" value={form.ownerEmail} onChange={set("ownerEmail")} />
                <TextField label="Owner phone" required disabled value={form.ownerPhone} onChange={set("ownerPhone")} />
              </div>
            </Section>

            <Section title="Contact person">
              <SameAsCheckbox
                label="Same as owner"
                checked={form.contactSameAsOwner}
                onChange={set("contactSameAsOwner")}
              />
              {!form.contactSameAsOwner && (
                <>
                  <TextField label="Contact name" required value={form.contactName} onChange={set("contactName")} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Contact email" required type="email" value={form.contactEmail} onChange={set("contactEmail")} />
                    <TextField label="Contact phone" required value={form.contactPhone} onChange={set("contactPhone")} />
                  </div>
                </>
              )}
            </Section>

            <Section title="Registered address">
              <AddressFields value={form.registered} onChange={set("registered")} />
            </Section>

            <Section title="Branch address">
              <SameAsCheckbox
                label="Same as registered address"
                checked={form.branchSameAsRegistered}
                onChange={set("branchSameAsRegistered")}
              />
              {!form.branchSameAsRegistered && (
                <AddressFields value={form.branch} onChange={set("branch")} />
              )}
            </Section>

            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-[#FF6B35] px-10 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Next
              </button>
            </div>
          </form>
        ) : tab === 1 ? (
          <BusinessPotential
            onBack={() => setTab(0)}
            onNext={() => setTab(2)}
          />
        ) : (
          <Documents
            onBack={() => setTab(1)}
            onSubmit={submitForm}
            error={submitMessage}
          />
        )}
      </div>
    </div>
  );
}
