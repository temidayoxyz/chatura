import { ConversationsWorkspace } from "@/components/ConversationsWorkspace";
import type { ConversationFilter, ConversationTab } from "@/lib/types";

const TABS: ConversationTab[] = ["mine", "unassigned", "all", "mentions", "unattended"];

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const get = (key: string) => {
    const value = params[key];
    return typeof value === "string" && value ? value : undefined;
  };

  const view = get("view");
  const folder = get("folder");
  const filter: ConversationFilter = {
    tab: view && TABS.includes(view as ConversationTab) ? (view as ConversationTab) : undefined,
    inboxId: get("inbox"),
    teamId: get("team"),
    labelId: get("label"),
    folder: folder === "priority" || folder === "leads" ? folder : undefined,
  };

  // Key forces a remount when sidebar filters change so list/thread re-sync.
  return (
    <ConversationsWorkspace
      key={JSON.stringify(filter)}
      initialFilter={filter}
    />
  );
}
