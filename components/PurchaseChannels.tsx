import { purchaseChannels } from "@/lib/content";

type PurchaseChannelsProps = {
  tone?: "light" | "dark";
};

export function PurchaseChannels({ tone = "dark" }: PurchaseChannelsProps) {
  const isDark = tone === "dark";

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {purchaseChannels.map((channel) => {
        const available = channel.status === "available" && channel.href;

        return (
          <li
            key={channel.id}
            className={`rounded-sm border p-4 ${
              isDark
                ? "border-white/15 bg-white/10"
                : "border-[rgba(53,102,179,0.14)] bg-white"
            }`}
          >
            <p
              className={`text-sm ${isDark ? "text-cream/70" : "text-ink-soft"}`}
            >
              {channel.name}
            </p>
            {available ? (
              <a
                href={channel.href ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition ${
                  isDark
                    ? "bg-cream text-brand-ink hover:bg-white"
                    : "bg-brand text-cream hover:bg-brand-deep"
                }`}
              >
                已上架，前往購買
              </a>
            ) : (
              <p
                className={`mt-2 text-sm ${
                  isDark ? "text-cream/75" : "text-ink-soft"
                }`}
                aria-disabled="true"
              >
                等待更新
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
