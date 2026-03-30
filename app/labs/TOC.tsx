"use client";
import { Nav, NavItem, NavLink } from "react-bootstrap";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function TOC() {
  const pathname = usePathname();
  return (
    <Nav variant="pills" className="gap-2">
      <NavItem>
        <NavLink href="/labs" as={Link} active={pathname === "/labs"}>
          Labs
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/labs/lab1" as={Link} active={pathname === "/labs/lab1"}>
          Lab 1
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/labs/lab2" as={Link} active={pathname === "/labs/lab2"}>
          Lab 2
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/labs/lab3" as={Link} active={pathname === "/labs/lab3"}>
          Lab 3
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/labs/lab4" as={Link} active={pathname === "/labs/lab4"}>
          Lab 4
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/labs/lab5" as={Link} active={pathname === "/labs/lab5"}>
          Lab 5
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="/" as={Link} active={pathname === "/"}>
          Kambaz
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink href="https://github.com/benjaspet" id="wd-github">
          My GitHub
        </NavLink>
      </NavItem>
    </Nav>
  );
}
