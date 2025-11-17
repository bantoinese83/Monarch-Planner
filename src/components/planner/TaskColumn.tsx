import { TaskComposer } from "./TaskComposer";
import { PlanInsights } from "./PlanInsights";
import { TaskList } from "./TaskList";

export const TaskColumn = () => (
  <div className="space-y-6">
    <TaskComposer />
    <PlanInsights />
    <TaskList />
  </div>
);
