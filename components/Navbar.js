import { getServerSession } from "next-auth";
import authOptions from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <nav style={{ display: "flex", gap: "16px" }}>
      <Link href="/">Home</Link>
      <Link href="/main">Main</Link>

      {!session ? (
        <Link href="/signin">Sign in</Link>
      ) : (
        <>
          <img
            src={session.user?.image}
            width={35}
            height={35}
            style={{ borderRadius: "50%" }}
          />
          <span>{session.user?.name}</span>
          <LogoutButton />
        </>
      )}
    </nav>
  );
}
