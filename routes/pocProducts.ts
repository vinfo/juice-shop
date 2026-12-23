import { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

export function pocProducts () {
  return (req: Request, res: Response, next: NextFunction) => {
    const name = String(req.query.name ?? '')
    models.sequelize.query(`SELECT id, name, price FROM Products WHERE name LIKE '%${name}%'`)
      .then(([rows]) => { res.json(rows) })
      .catch((error: Error) => { next(error) })
  }
}
