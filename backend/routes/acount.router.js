import express from "express";
import authMiddleware from "../middleware.js";
import {getBalance, transferMoney} from "../controllers/account.controller.js";

const accountRouter = express.Router();

accountRouter.get('/balance', authMiddleware, getBalance);

accountRouter.post('/moneyTransfer', authMiddleware, transferMoney);

export default accountRouter;