const ClientsController = {};

import ClientsModel from "../models/ClientsModel.js";
import Client from "../models/ClientsModel.js";

//Select
ClientsController.getClients = async (req, res) => {
    const clients = await Client.find();
    res.json(clients);
}

//INSERT
ClientsController.insertClient = async (req, res) => {
    //1.solicito los datos a guardar
    const { name, lastName, email, password, phone, address } = req.body;
    //2. lleno una instancia de schema
    const newClient = new Client({name, lastName, email, password, phone, address});
    //3.guardo en la base de datos
    await newClient.save();

    res.json({message:"Cliente guardado correctamente"});
};

//Eliminar
ClientsController.deleteClient = async (req, res) => {
    await Client.findByIdAndDelete(req.params.id);
    res.json({message:"Cliente eliminado correctamente"});
};

//Actualizar
ClientsController.updateClient = async (req, res) => {
    const { name, lastName, email, password, phone, address } = req.body;
    await ClientsModel.findByIdAndUpdate(req.params.id,{
        name,
        lastName,
        email, 
        password,
        phone,
        address,
       }, {new:true});
    res.json({message:"Cliente actualizado correctamente"});
};

export default ClientsController;