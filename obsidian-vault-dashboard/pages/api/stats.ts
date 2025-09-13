import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    totalFunds: 1250000,
    totalSupporters: 482,
    history: [
      { time: "Day 1", funds: 100000 },
      { time: "Day 2", funds: 250000 },
      { time: "Day 3", funds: 500000 },
      { time: "Day 4", funds: 750000 },
      { time: "Day 5", funds: 1250000 },
    ],
  });
}