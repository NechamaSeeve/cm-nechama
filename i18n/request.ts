import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(() => {
  return { locale: "en", messages: {} };
});
