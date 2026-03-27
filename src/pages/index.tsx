import React from "react";
import { Header } from "@/components/layout/Header/Header";
import {
  HeaderLinks,
  HeaderDesc,
} from "@/components/layout/Header/headerLinks";
import styles from "@/app/page.module.scss";
import { Main } from "@/components/layout/Main/Main";

export default function IndexPage() {
  return (
    <>
      <Header
        desc={HeaderDesc.TODAY_TASKS_DESC}
        page={HeaderLinks.TODAY_TASKS_TITLE}
      />
      <main className="main">
        <Main />
      </main>
    </>
  );
}
