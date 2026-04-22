import express from 'express';
import ClientController from '../controller/ClientController.js';

const router = express.Router();

router.route("/")
.get(ClientController.getClients)
.post(ClientController.insertClient);

router.route("/:id")
.put(ClientController.updateClient)
.delete(ClientController.deleteClient);

export default router;