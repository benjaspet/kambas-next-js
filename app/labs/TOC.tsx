"use client";
import { Nav, NavItem } from "react-bootstrap";
import Link from "next/link";

export default function TOC() {
 return (
   <Nav variant="pills">
     <NavItem>
       <Link href="/labs" className="nav-link">Labs</Link>
     </NavItem>
     <NavItem>
       <Link href="/labs/lab1" className="nav-link">Lab 1</Link>
     </NavItem>
     <NavItem>
       <Link href="/labs/lab2" className="nav-link">Lab 2</Link>
     </NavItem>
     <NavItem>
       <Link href="/labs/lab3" className="nav-link">Lab 3</Link>
     </NavItem>
     <NavItem>
       <Link href="/" className="nav-link">Kambaz</Link>
     </NavItem>
     <NavItem>
       <a href="https://github.com/benjaspet" className="nav-link" id="wd-github">My GitHub</a>
     </NavItem>
   </Nav>
);}
