import Image from "next/image";

export default function Logo() {
  return <Image className="logo" src="/images/logo.png" alt="CloudZones" width={629} height={132} loading="eager" />;
}
