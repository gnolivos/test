import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <p>Home</p>
      <Link href={'/chanchito'}>Ir a chanchito</Link>
      <Image alt='' src='/vsc.png' width={400} height={400} />
    </div>
  );
}
