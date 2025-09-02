import { useEffect, useState } from "react";

type PositionMonitorProps = {
  positions: {
    symbol: string;
    value: number;
    change: number;
    status: string;
  }[];
  alerts: { severity: "warning" | "critical"; message: string }[];
};

export function PositionMonitor({ positions, alerts }: PositionMonitorProps) {
  // Requirements:
  // - Show positions in a table format
  // - Highlight positions that changed since last update
  // - Display alerts with different severity colors
  // - Include a "Last Updated" timestamp
  // - Handle loading states when positions is undefined

  const [positionsState] =
    useState<PositionMonitorProps["positions"]>(positions);

  const severity = {
    warning: "text-orange-500",
    critical: "text-red-500",
  };
  const tableHeaders = Object.keys(positions[0]);

  if (!positionsState) {
    return <div>Loading positions...</div>;
  }

  if (positionsState.length === 0) {
    return <div>no positions available</div>;
  }

  useEffect(() => {});

  return (
    <div>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      {alerts.length > 0 &&
        alerts.map((alert) => (
          <p className={severity[alert.severity]}>{alert.message}</p>
        ))}

      <div className="flex gap-3">
        {tableHeaders.map((header) => (
          <h2 role="col" key={header}>
            {header}
          </h2>
        ))}
      </div>

      <div className="flex flex-col">
        {positionsState.map((position) => (
          <div className="flex flex-row gap-3">
            <h2>{position.symbol}</h2>
            <h2>{position.value}</h2>
            <h2>{position.change}</h2>
            <h2>{position.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
