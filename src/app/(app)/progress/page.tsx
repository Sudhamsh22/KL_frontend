'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { progressData } from '@/lib/placeholder-data';
import { CheckCircle, ListTodo } from 'lucide-react';

const wellBeingChartConfig = {
  score: {
    label: 'Well-being Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const attendanceChartConfig = {
  attended: {
    label: 'Attended',
  },
missed: {
    label: 'Missed',
  },
} satisfies ChartConfig;

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Progress Monitoring</h2>
        <p className="text-muted-foreground">
          Counselor tool to track user progress and support structure.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Well-being Score Over Time</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={wellBeingChartConfig} className="h-64 w-full">
              <LineChart data={progressData.wellBeing} margin={{ left: 12, right: 12, top: 5, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis domain={[50, 90]} />
                <Tooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="score" stroke="var(--color-score)" strokeWidth={3} dot={{ r: 6, fill: "var(--color-score)" }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Session Attendance</CardTitle>
            <CardDescription>Total counseling sessions</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ChartContainer config={attendanceChartConfig} className="mx-auto aspect-square h-48">
              <PieChart>
                <Tooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                <Pie data={progressData.sessionAttendance} dataKey="value" nameKey="name" innerRadius={40} outerRadius={60} strokeWidth={2}>
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListTodo className="h-6 w-6" />
            Counselor Recommendations
          </CardTitle>
          <CardDescription>
            Next steps and suggestions for continued support and growth.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {progressData.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground">{rec}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
