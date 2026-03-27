"use client";

import { Link } from "react-router-dom";
import styles from "./header.module.scss";
import { useState } from "react";
import { isTaskDueOn } from "@/lib/occurrence";

import { HeaderDesc, HeaderLinks } from "./headerLinks";
import { Button } from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import AddTaskForm from "@/components/Task/AddTaskForm";
import useTasks from "@/hooks/useTasks";

interface HeaderProps {
  desc: HeaderDesc;
  page: HeaderLinks;
}

function Header({ desc, page }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const { add, tasks } = useTasks();

  const today = new Date();
  const userTodayCount = (tasks || []).filter(
    (t) => isTaskDueOn(t, today) && !(t as any).done,
  ).length;

  const todayCount = userTodayCount;

  const allCount = (tasks || []).length;

  return (
    <header className={styles.header}>
      <div className={styles.header__top}>
        <div className={styles.links}>
          <Link
            to="/"
            className={`${styles.link} ${
              page === HeaderLinks.TODAY_TASKS_TITLE ? styles.linkActive : ""
            }`}
          >
            {HeaderLinks.TODAY_TASKS_TITLE}
            <span className={styles.link__count}>{todayCount}</span>
          </Link>
          <Link
            to="/all-workflow"
            className={`${styles.link} ${
              page === HeaderLinks.ALL_TASKS_TITLE ? styles.linkActive : ""
            }`}
          >
            {HeaderLinks.ALL_TASKS_TITLE}
            <span className={styles.link__count}>{allCount}</span>
          </Link>
        </div>
        {page === HeaderLinks.ALL_TASKS_TITLE && (
          <Button style="primary" size={"large"} onClick={() => setOpen(true)}>
            Створити
          </Button>
        )}
      </div>
      <p className={styles.header__desc}>{desc}</p>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Створення задачі"
      >
        <AddTaskForm
          onCreate={(t) => {
            try {
              add(t);
            } catch (e) {
              console.error(e);
            }
            setOpen(false);
          }}
        />
      </Modal>
    </header>
  );
}

export { Header };
