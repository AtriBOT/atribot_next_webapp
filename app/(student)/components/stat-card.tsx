
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  value: number;
  label: string;
  icon: React.ReactNode;
}

export default function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <Card className="rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
      <CardContent className="p-4 flex items-center space-x-3">
        <div className="p-3 bg-blue-100 rounded-full text-blue-600">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
