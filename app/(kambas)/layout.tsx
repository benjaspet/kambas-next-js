import { ReactNode } from "react";
import KambazNavigation from "./navigation";
import StoreProvider from "./StoreProvider";

import "./styles.css";
import Session from "./session";

export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <StoreProvider>
      <Session>
        <div id="wd-kambaz">
          <div className="d-flex">
            <div>
              <KambazNavigation />
            </div>
            <div className="wd-main-content-offset p-3">{children}</div>
          </div>
        </div>
      </Session>
    </StoreProvider>
  );
}
