"use client";
import { useRouter, useSearchParams } from "next/navigation";
import ChatsView from "../ChatsView";
import { useWorkspace, PageHead } from "./shared";
export default function InboxWorkspace() {
  const { refreshKey, meta, actor } = useWorkspace(),
    params = useSearchParams(),
    router = useRouter();
  return (
    <>
      <PageHead
        title="Inbox"
        description="Probo conversations, intent and linked enquiries"
      />
      <div className="cw-legacy-inbox">
        <ChatsView
          refreshTick={refreshKey}
          focusChatId={params.get("chat")}
          onSelectChat={(id) =>
            router.push(`/crm/inbox?chat=${encodeURIComponent(id)}`, {
              scroll: false,
            })
          }
          onCloseChat={() => router.push("/crm/inbox", { scroll: false })}
          owners={meta?.owners.map((x) => x.name) || []}
          readOnly={actor.legacy}
          onOpenLead={(id) => router.push(`/crm/leads?lead=${id}`)}
          onUnauthorized={() => location.assign("/crm")}
        />
      </div>
    </>
  );
}
