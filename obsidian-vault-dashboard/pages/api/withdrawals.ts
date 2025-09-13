import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json([
    { wallet: "0x1234...abcd", amount: 5000, unlocksIn: 7 },
    { wallet: "0xabcd...5678", amount: 12000, unlocksIn: 14 },
  ]);
}