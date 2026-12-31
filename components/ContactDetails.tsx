import { contact } from "@/lib/site";

/** Lists only the details filled in in lib/site.ts. */
export default function ContactDetails() {
  const { phone, email, address } = contact;
  if (!phone && !email && !address) return null;
  return (
    <dl className="details">
      {phone && (
        <div>
          <dt>Phone</dt>
          <dd>
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
          </dd>
        </div>
      )}
      {email && (
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
      )}
      {address && (
        <div>
          <dt>Address</dt>
          <dd>{address}</dd>
        </div>
      )}
    </dl>
  );
}
