import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({ mensaje: "holaaaaaa" });
});

export default router;