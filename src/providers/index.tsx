import { NextIntlClientProvider } from "next-intl";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </div>
  );
}
