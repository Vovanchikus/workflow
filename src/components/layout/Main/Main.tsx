"use client";

import { useState } from "react";
import styles from "./main.module.scss";
import { WorkflowListToday } from "@/components/workflow/WorkflowList/WorkflowListToday";
import { AddTaskForm } from "@/components/Task/AddTaskForm";
import Modal from "@/components/ui/Modal/Modal";
import useTasks from "@/hooks/useTasks";

function Main() {
  const { add } = useTasks();
  const [open, setOpen] = useState(false);

  return (
    <main className={styles.main}>
      <WorkflowListToday />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Створення задачі"
      >
        <AddTaskForm
          onCreate={(t) => {
            add(t);
            setOpen(false);
          }}
        />
      </Modal>
    </main>
  );
}

export { Main };
