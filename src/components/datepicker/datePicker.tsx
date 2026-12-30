import styles from "./datePicker.module.css";
import { CalendarDays } from "lucide-react";
type DatePickerProps = {
  date: string | null;
  setDate: React.Dispatch<React.SetStateAction<string | null>>;
};
export const DatePicker = ({ date, setDate }: DatePickerProps) => {
  return (
    <>
      <div className={styles["input__date-container"]}>
        <input
          id="user-date"
          name="date"
          onChange={(e) => setDate(e.target.value)}
          value={date ?? ""}
          className={styles["date__container-input"]}
          type="date"
        />

        <CalendarDays className={styles["date__container-icon"]} />
      </div>
    </>
  );
};
