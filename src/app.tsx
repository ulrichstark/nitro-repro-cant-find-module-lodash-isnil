import { Line, LineChart, XAxis, YAxis } from "recharts";

export function App() {
    return (
        <LineChart data={[]}>
            <XAxis dataKey="formattedDate" />
            <YAxis />
            <Line type="monotone" dataKey="count" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
    );
}
