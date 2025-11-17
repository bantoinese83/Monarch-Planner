const ShimmerBlock = ({ height }: { height: number }) => (
  <div className="animate-pulse rounded-3xl bg-white/5" style={{ height }} />
);

const PlannerSkeleton = () => (
  <section className="grid gap-6 md:grid-cols-planner">
    <div className="glass-panel rounded-3xl p-6">
      <div className="space-y-4">
        <ShimmerBlock height={32} />
        <ShimmerBlock height={24} />
        <ShimmerBlock height={180} />
      </div>
    </div>
    <div className="glass-panel rounded-3xl p-6">
      <div className="space-y-4">
        <ShimmerBlock height={48} />
        <ShimmerBlock height={32} />
        <ShimmerBlock height={240} />
      </div>
    </div>
  </section>
);

export default PlannerSkeleton;
