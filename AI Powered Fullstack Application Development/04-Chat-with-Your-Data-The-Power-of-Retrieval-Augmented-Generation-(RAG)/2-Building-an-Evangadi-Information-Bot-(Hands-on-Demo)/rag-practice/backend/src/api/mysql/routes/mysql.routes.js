import express from "express";
import { handleTextUpload } from '../../../middleware/upload.js';

import {
  postMysqlController
} from '../controller/mysql.controller.js';


const mysqlRouter = express.Router();


/**
 * @route POST /api/mysql
 * @desc Upload a .txt file, chunk, embed, and store in MySQL
 */
mysqlRouter.post('/', handleTextUpload, postMysqlController);