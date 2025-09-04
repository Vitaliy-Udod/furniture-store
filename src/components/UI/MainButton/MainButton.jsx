import styles from "./MainButton.module.css";

export default function MainButton({ children, ...props }) {
  return (
    <button {...props} className={styles.main_btn}>
      {children}
    </button>
  );
}
