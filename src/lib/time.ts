import dayjs from "dayjs";
import "dayjs/locale/ko";

dayjs.locale("ko");

export function formatDate(value: Date) {
  return dayjs(value).format("YYYY.MM.DD HH:mm");
}
