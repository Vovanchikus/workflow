import React from "react";
import { Header } from "@/components/layout/Header/Header";
import {
  HeaderLinks,
  HeaderDesc,
} from "@/components/layout/Header/headerLinks";
import styles from "@/app/all-workflow/page.module.scss";
import { AllTasksMain } from "@/components/layout/AllTasks/AllTasksMain";

export default function AllWorkflowPage() {
  return (
    <>
      <Header
        desc={HeaderDesc.ALL_TASKS_DESC}
        page={HeaderLinks.ALL_TASKS_TITLE}
      />
      <main className="main">
        <AllTasksMain />
      </main>
    </>
  );
}
