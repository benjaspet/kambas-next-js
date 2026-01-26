import Link from "next/link";

export default function AccountNavigation() {
  return (
    <div id="wd-account-navigation">
      <ul>
        <li><Link href="signin">Signin</Link></li>
        <li><Link href="signup">Signup</Link></li>
        <li><Link href="profile">Profile</Link></li>
      </ul>
    </div>
  );
}