import { Container } from "@/components/shared/Container";

const stats = [
  { value: "5+", label: "Projects Delivered" },
  { value: "3", label: "Happy Clients" },
  { value: "< 48hr", label: "Response Time" },
  { value: "100%", label: "On-Time Delivery" },
];

export function TrustIndicators() {
  return (
    <div className="bg-[#F4F8F9] border-y border-slate-100">
      <Container>
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <span
                className="text-2xl font-bold gradient-text"
                style={{ fontWeight: 700 }}
              >
                {stat.value}
              </span>
              <span className="text-xs text-[#94a3b8] font-medium mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
