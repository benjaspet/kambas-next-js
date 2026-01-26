import Link from "next/link";

export default function Signin() {
 return (
   <div id="wd-signin-screen">
     <h3>Sign in</h3>
     <input placeholder="username" className="wd-username" type="text" /> <br />
     <input placeholder="password" type="password" className="wd-password" /> <br />
     <Link href="/dashboard"> Sign in </Link><br />
     <Link href="signup" id="wd-signup-link"> Sign up </Link>
   </div>
);}
