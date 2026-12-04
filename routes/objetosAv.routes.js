import { Router } from "express";
const router = Router();

const TIPOS_PERMITIDOS = ["ARMA","ARMADURA","CONSUMIBLE"]

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

router.get("/",(req,resp)=>{
    resp.json(inventario);
});

router.patch("/:id",(req,resp)=>{
    let id = parseInt(req.params.id);
    let indice = inventario.findIndex(
        i => i.id===id
    );

    if(indice===-1){
        return resp.status(400).json({mensaje: "id no encontrado"})
    }

    let objetoActual = inventario[indice];

    if(objetoActual.cantidad<=0){
        return resp.status(400).json({mensaje: "objeto no accsible "})
    }

    objetoActual.cantidad-=1;
    if(objetoActual.cantidad===0){
        inventario.splice(indice, 1);
        return resp.status(200).json({
            mensaje:`Has utilizado ${objeto.nombre}y se ha eliminado del inventario`
        });
    }
    resp.status(200).json({mensaje: "objeto utilizado descontado"})

});



router.post("/",(req,resp)=>{
    const objeto = req.body;

    if(!objeto){
        return resp.status(400).json({mensaje: "datos invalidos"});
    }

    let tipoNorm = objeto.tipo.toUpperCase()
    if(!TIPOS_PERMITIDOS.includes(tipoNorm)){
        return resp.status(400).json({mensaje: "Tipo de objeto no permitido"});
    }

    if(typeof objeto.cantidad !== "number"|| objeto.cantidad<=0 ){
        return resp.status(400).json({ mensaje: "tipo de dato no valido" });
    }

    if(typeof objeto.valor !== "number"|| objeto.valor<0 ){
        return resp.status(400).json({ mensaje: "tipo de dato no valido" });
    }

    let nuevoId = inventario.length > 0 ? Math.max(...inventario.map(o => o.id)) + 1 : 1;

    let nuevo = {
        id: nuevoId,
        nombre: objeto.nombre,
        tipo:tipoNorm,
        cantidad:objeto.cantidad,
        valor:objeto.valor
    }
    inventario.push(nuevo);

    return resp.status(201).json(nuevo)

})





export default router;