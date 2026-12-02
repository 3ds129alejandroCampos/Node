import { Router } from "express";

const router = Router();

const partidas = [
  {
    id: 1,
    jugador: "Luis",
    numeroSecreto: 7,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false
  },
  {
    id: 2,
    jugador: "Paloma",
    numeroSecreto: 3,
    intentos: 2,
    estado: "FINALIZADA",
    ganado: true
  }
];

router.post("/", (req, res) => {
  const { jugador } = req.body;

  if (!jugador) {
    return res.status(400).json({ mensaje: "El nombre del jugador es obligatorio" });
  }

  const nuevoId = partidas.length > 0 ? partidas[partidas.length - 1].id + 1 : 1;
  
  const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

  const nuevaPartida = {
    id: nuevoId,
    jugador,
    numeroSecreto: numeroAleatorio,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false
  };

  partidas.push(nuevaPartida);
  res.status(201).json(nuevaPartida);
});

router.get("/", (req, res) => {
  res.json(partidas);
});

router.post("/:id/adivinar", (req, res) => {
  const id = Number(req.params.id);
  const { numero } = req.body;

  const partida = partidas.find(p => p.id === id);

  if (!partida) {
    return res.status(404).json({ mensaje: "Partida no encontrada" });
  }

  if (partida.estado === "FINALIZADA") {
    return res.status(400).json({ mensaje: "Esta partida ya ha finalizado" });
  }

  if (numero === undefined || typeof numero !== "number") {
    return res.status(400).json({ mensaje: "Debes enviar un número válido en el body" });
  }

  
  partida.intentos += 1;

  if (numero < partida.numeroSecreto) {
    return res.json({
      mensaje: "El número secreto es mayor",
      intentos: partida.intentos,
      estado: partida.estado
    });
  }

  if (numero > partida.numeroSecreto) {
    return res.json({
      mensaje: "El número secreto es menor",
      intentos: partida.intentos,
      estado: partida.estado
    });
  }


  partida.estado = "FINALIZADA";
  partida.ganado = true;

  res.json({
    mensaje: "¡Felicidades! Adivinaste el número secreto",
    partida
  });
});

export default router;