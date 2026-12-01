import { TimelineItem } from "@/components/activities/TimelineItem";
import { Card } from "@/components/ui/Card";
import { RECENT_ACTIVITY } from "@/data/dashboard";

export function RecentActivity() {
  return (
    <Card title="Recent Activity" action={{ label: "View all", href: "/activities" }} className="h-full">
      <ul className="pt-1">
        {RECENT_ACTIVITY.map((item, index) => (
          <TimelineItem key={item.id} item={item} isLast={index === RECENT_ACTIVITY.length - 1} />
        ))}
      </ul>
    </Card>
  );
}
