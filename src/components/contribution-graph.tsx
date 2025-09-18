
'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Dot } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';


interface ContributionGraphProps {
  data: { date: number; amount: number }[];
}

const chartConfig = {
  amount: {
    label: "Amount",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export const ContributionGraph = ({ data }: ContributionGraphProps) => {
  if (!data || data.length === 0) {
    return (
        <div className="flex items-center justify-center h-48 text-muted-foreground rounded-lg border-2 border-dashed">
            <p>No contribution data to display for the current month.</p>
        </div>
    )
  }
  
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart 
        data={data} 
        margin={{ top: 20, right: 20, bottom: 5, left: 20 }}
        accessibilityLayer
      >
        <CartesianGrid vertical={false} />
        <XAxis 
          dataKey="date"
          type="number"
          domain={[0, 'dataMax']} 
          tickLine={false} 
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => (value === 0 ? '' : value)}
        />
        <YAxis
          scale="pow"
          exponent={0.5}
          tickFormatter={(value) => `₹${value}`}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 12 }}
          ticks={[0, 100, 500, 1000, 10000]}
          domain={[0, 10000]}
        />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          content={<ChartTooltipContent 
              formatter={(value) => `₹${(value as number).toFixed(2)}`}
              labelFormatter={(label) => `Day ${label}`}
              labelClassName="text-sm"
              indicator="dot"
          />}
        />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="var(--color-amount)"
          strokeWidth={2}
          dot={(props) => {
            const { key, ...rest } = props;
            return <Dot key={key} {...rest} />;
          }}
        />
      </LineChart>
    </ChartContainer>
  );
};
