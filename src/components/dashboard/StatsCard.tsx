interface StatsCardProps {
    label: string;
    value: string | number;
    colorClass: string; // e.g. "text-purple-600"
}

export default function StatsCard({ label, value, colorClass }: StatsCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 card-hover">
            <div className="text-sm text-gray-500 mb-2">{label}</div>
            <div className={`text-3xl font-bold ${colorClass}`}>{value}</div>
        </div>
    );
}
