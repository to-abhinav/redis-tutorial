import express from "express";
import { emailQueue } from "./queue";
import { Backoffs, delay } from "bullmq";

const app = express();

app.use(express.json());

app.post("/welcome-email", async (req, res) => {
  const job = emailQueue.add(
    "Send-welcome-email",
    {
      to: req.body.to,
      name: req.body.name || "Costumer",
    },
    {
      attempts: 3,
      backoffs: {
        type: {
          type: "exponential",
          delay: 1000,
        },
      },
    },
  );

  res.json({ message: "email added ", jobId: job.id });
});
app.listen(3000, () => console.log("listning at port 3000"));
