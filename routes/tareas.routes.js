import { Router } from "express";

const router = Router();

let tareas = [
  { id: 1, titulo: "Estudiar Node", completada: false }
];

router.get("/", (req, res) => {
  res.json(tareas);
});

// GET /tareas/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  res.json(tarea);
});

router.post("/", (req, res) => {
  const { titulo } = req.body;

  if (!titulo) {
    return res.status(400).json({ mensaje: "El título es obligatorio" });
  }

  const nuevoId = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;

  const nuevaTarea = {
    id: nuevoId,
    titulo,
    completada: false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  tarea.completada = true;
  res.json(tarea);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = tareas.find(t => t.id === id);

  if (!existe) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  tareas = tareas.filter(t => t.id !== id);
  res.json({ mensaje: "Tarea eliminada correctamente" });
});

export default router;